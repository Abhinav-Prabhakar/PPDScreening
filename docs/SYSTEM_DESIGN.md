# System Design — Multimodal PPD Screening Support

**Version:** 0.1
**Scope:** research prototype and pilot deployment, not a regulated device.
**v1 modalities:** clinical + audio + text. Video is shown below as a v2
extension only; it is not captured or scored in v1.
**Depends on:** `research/02`, `research/06`, `docs/EXPERIMENT_PLAN.md`

---

## 1. Design constraints that drive everything

1. **n will be small (<1,000).** Any architecture with more parameters than
   events will overfit. Encoders must be frozen or lightly adapted.
2. **Video will often be missing.** Refusal is likely; the system must work
   without it.
3. **ASR fails on vernacular speech.** Kannada WER on real clinical audio is
   54–98%; Hindi 39–72%. A text branch cannot be the backbone for low-literacy
   participants.
4. **Audio quality is uncontrolled.** Fans, infants, wards, phone AGC. Every
   signal must pass a QC gate and carry a quality covariate.
5. **The clinician is the decision-maker.** Output is evidence, not a verdict.
6. **A suicide disclosure must never depend on the model.** It is a separate,
   deterministic rule layer.

---

## 2. Architecture at a glance

```
                    ┌──────────────────────────────┐
                    │  Capture (tablet / phone)     │
                    │  consent → CRF → EPDS →      │
                    │  5 recording tasks (~6 min)   │
                    └──────────────┬───────────────┘
                                   │ encrypted local store
        ┌──────────────────────────┼──────────────────────────┐
        │                          │                          │
   ┌────▼─────┐              ┌─────▼──────┐            ┌──────▼──────┐
   │ Tabular  │              │   Audio    │            │    Video    │
   │ encoder  │              │  encoder   │            │  encoder    │
   └────┬─────┘              └─────┬──────┘            └──────┬──────┘
        │                          │                          │
        │                    ┌─────▼──────┐                   │
        │                    │    Text    │ (only if ASR/     │
        │                    │  encoder   │  human transcript │
        │                    └─────┬──────┘  is usable)       │
        │                          │                          │
        └──────────────┬───────────┴──────────┬───────────────┘
                       │                      │
              per-modality calibrated heads + quality/mask vector
                       │
              ┌────────▼─────────┐
              │ Availability-    │  ≤20 parameters
              │ aware late fusion│  modality dropout in training
              └────────┬─────────┘
                       │
              ┌────────▼─────────┐
              │ Calibration +    │  temperature scaling,
              │ conformal layer  │  Mondrian by language
              └────────┬─────────┘
                       │
        ┌──────────────┼───────────────────┐
        │              │                   │
  ┌─────▼─────┐  ┌─────▼──────┐     ┌──────▼───────┐
  │ Safety    │  │ Triage     │     │ Explanation  │
  │ rule layer│  │ bands +    │     │ (modality    │
  │ (item 10, │  │ abstention │     │ contribution,│
  │  SI, IPV) │  │            │     │ counterfacts)│
  └─────┬─────┘  └─────┬──────┘     └──────┬───────┘
        └──────────────┼───────────────────┘
                       │
              ┌────────▼─────────┐
              │ Clinician report │
              └──────────────────┘
```

---

## 3. Capture layer

**Device:** one fixed tablet or phone model per site. Device ID recorded.
**App:** offline-first; data stays on device until encrypted sync.
**Session:** consent → CRF → EPDS/PHQ-9/GAD-7 → 5 recording tasks → QC → upload.

**Recording settings**
- Audio: 48 kHz, 16-bit, mono WAV; no AGC, no noise suppression.
- Video: 1080p, 30 fps; face fills ~40% of frame height.
- Mic 20–30 cm from mouth; fan off; door closed.
- Metadata: device, room, language, task, duration, SNR, clipping.

**QC gate (reject/re-record before upload)**
| Check | Threshold |
|-------|-----------|
| Duration | ≥30 s per task, ≥80 s voiced total |
| SNR | ≥15 dB (report; do not silently drop) |
| Clipping | <1% samples at full scale |
| Voiced fraction | ≥30% |
| Face detection (video) | ≥80% frames |
| Target speaker | single speaker, no interviewer |
| Transcript (text) | ≥50 participant words, if text branch used |

A rejected recording is logged, not deleted. Rejection rate is a study outcome.

---

## 4. Modality encoders

### 4.1 Tabular
- **Model:** elastic-net logistic regression, 8–12 pre-specified variables.
- **Missingness:** MICE inside CV folds, outcome included, m=20–40; missingness
  indicators retained.
- **Why not XGBoost:** at n<1,000, penalised LR is more stable and external
  performance is comparable; boosting is a benchmark only.

### 4.2 Audio
- **Features (Stage 1):** ~120-dim — eGeMAPS-88 or licence-free equivalent
  (librosa + parselmouth) + VAD timing (rate on voiced time, pause count,
  pause duration, percent pause, voicing ratio) + F0 variability (not mean F0).
- **Model:** L2 logistic regression, class-weighted.
- **Stage 2:** frozen Whisper-large-v3 or XLS-R-300m embeddings, mean+std pooled
  over layers 6–24, linear probe. Speaker-adversarial head if n permits.
- **Quality covariates:** SNR, voiced fraction, clipping, device, language mix.

### 4.3 Text
- **Input:** participant turns only; interviewer speech removed.
- **Model:** frozen multilingual encoder (LaBSE / MuRIL / IndicBERT) + linear
  probe; TF-IDF + LR as the floor.
- **Reality check:** if ASR WER >40%, the text branch is flagged unavailable and
  the system degrades to audio + clinical rather than using garbage text.
- **LLM use:** structured feature extraction with human audit, never as the
  label source or autonomous scorer.

### 4.4 Video
- **Features:** OpenFace 3.0 AUs, gaze, head pose, blink rate; or MediaPipe
  landmarks + blendshapes. Session summary statistics (mean, SD, velocity).
- **Model:** gradient boosting or logistic regression on summary features.
  **Do not train a video CNN/transformer on <1,000 participants.**
- **Quality covariates:** face detection rate, head pose variance, illumination.

---

## 5. Fusion layer

**Availability-aware late fusion, ≤20 parameters.**

Inputs per modality:
- calibrated probability `p_m`
- availability mask `a_m ∈ {0,1}`
- quality score `q_m ∈ [0,1]`
- interaction terms `a_m × p_m` and `a_m × q_m` (limited)

Model: logistic regression with monotonic constraints where justified.
Training: modality dropout (p=0.1–0.3) so the gate sees incomplete patterns.

**Invariant:** adding a modality must not reduce performance on the
availability pattern where it is present (test this explicitly).

**Refusal rule:** if fewer than two modalities are available, or all quality
scores are in the bottom decile, output "insufficient information — clinician
review" rather than a probability.

**Why not early fusion / a multimodal transformer:** parameter explosion,
modality dominance (text starves audio), no native missing path, and no
auditability. Late fusion is within noise of the best complex method in clinical
benchmarks and produced the only significant leakage-free gain in DAIC-WOZ.

---

## 6. Safety rule layer (deterministic, model-independent)

This layer runs **before** and **regardless of** the model output.

| Condition | Output |
|-----------|--------|
| EPDS item 10 > 0 | `URGENT_SAFETY` — same-day clinician contact |
| Prior suicide attempt + current ideation | `URGENT_SAFETY` |
| Psychosis/mania screen positive | `URGENT_PSYCHIATRIC` |
| IPV disclosed | `SAFETY_PATHWAY` — private assessment, no family involvement |
| Model p > high threshold | `REFER` |
| Model 0.15–0.45 or <2 modalities | `INSUFFICIENT — CLINICIAN REVIEW` |
| Model p < 0.15 and no safety trigger | `ROUTINE` |

Rules are versioned, unit-tested, and audited. The model cannot override them.

---

## 7. Output specification

The clinician sees:

```
PERINATAL MENTAL HEALTH — DECISION SUPPORT
Risk: ELEVATED (0.71, 95% CI 0.58–0.82)
Modalities available: clinical, audio, text. Video: not recorded.

Why:
  • Prior depressive episode, low social support, unplanned pregnancy  [clinical]
  • Reduced speech rate and longer pauses                             [audio]
  • Negative affect and guilt language                                [text]

Not enough evidence to say:
  • Whether this is unipolar depression — bipolar screen required
  • Risk of self-harm beyond the questionnaire item

Next step: clinician review within 48 hours. Consider psychiatry referral.
If any self-harm thought is disclosed, follow the escalation protocol.

Model: [version]. Trained on [n] women at [sites].
Validated internally; NOT validated in this population.
```

Every number is accompanied by uncertainty. No diagnosis. No reassurance.

---

## 8. Privacy architecture

- **On-device feature extraction where possible;** raw audio/video stays local
  unless consent explicitly permits upload.
- **Encrypted at rest** (device + server); keys managed separately.
- **No cloud sync by default;** no WhatsApp, no email.
- **Identifiers separated** from study data; linkage key held by PI.
- **Access control** by role; audit log for every access.
- **Retention** per consent; default 5 years; deletion verified.
- **DPDP Act 2023** compliance: purpose limitation, notice, consent, grievance
  officer.

---

## 9. Runtime targets

| Operation | Target |
|-----------|--------|
| Session capture | ≤10 min including consent and scales |
| On-device QC | <10 s |
| Feature extraction (audio+video) | <60 s on CPU |
| Inference (all modalities) | <5 s |
| Report generation | <2 s |
| Offline operation | full session, sync later |

If these are not met, the tool will not be used in a busy OPD.

---

## 10. Failure modes and mitigations

| Failure | Mitigation |
|---------|-----------|
| Model fits site/device | Speaker/site-adversarial training; domain classifier reported; external site |
| Audio unusable | QC gate; audio flagged unavailable; clinical-only output |
| ASR garbage | WER check; disable text branch; report availability pattern |
| Video refused | Optional by design; availability-aware gate |
| False reassurance | Never output "low risk = well"; abstention band; safety layer |
| Alert fatigue | Report deferral rate; calibrate to clinician-accepted PPV |
| Explanation misleading | Grouped permutation importance with CIs, not heatmaps |
| Model drift | Versioned models; periodic recalibration; monitoring plan |

---

## 11. What we will not build (v1)

- End-to-end multimodal transformer.
- Real-time video analysis.
- A patient-facing app that shows the score.
- An LLM that writes a diagnosis.
- A cloud service that stores raw recordings.
- Anything that claims clinical validity before external validation.

---

## 12. Research-to-product boundary

The research prototype and the clinical product are separate artefacts:

| Research prototype | Clinical product (future) |
|--------------------|---------------------------|
| Python notebooks + scripts | Validated software with QMS |
| Frozen encoders, offline features | Versioned model + monitoring |
| Internal + external validation | Regulatory pathway (CDSCO SaMD) |
| Open code and de-identified features | Security audit, DPIA, incident response |

Do not let a demo masquerade as a product. The gap is regulatory, not cosmetic.
