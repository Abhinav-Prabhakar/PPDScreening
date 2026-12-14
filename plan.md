# Project Plan — Multimodal Postpartum Depression Screening (India)

**Version:** 1.0
**Date:** 14 December 2026
**Team:** Nisha (clinical lead) · Navami (data & recruitment) · Abhinav (ML & engineering) · Faculty PI (TBD)
**Status:** research synthesis complete; protocol drafting; no data collection yet

---

## 0. Read this first

This plan is built on eleven research memos in `research/` and six survey
instruments in `docs/surveys/`. It deliberately contradicts parts of the
original ChatGPT plan, because the evidence moved.

**The five findings that change everything:**

1. **"Multimodal PPD detection" is no longer novel.** Two peer-reviewed systems
   exist as of 2026 — Videra/Griffin (US, n=275, AUC 0.886) and Han et al.
   (China, n=64, AUC 0.871). Any deck claiming "nobody has done this" will be
   embarrassed by one PubMed search. **Our novelty must be India, language,
   ASHA workflow, leakage control, calibration and abstention — not modality
   count.**
2. **The best PPD result in the literature did not use video.** Videra collected
   video and deliberately excluded it; text-only (AUC 0.860) beat audio-only
   (0.717) and fusion (0.844). Video is out of v1.
3. **The only pre-registered, leakage-controlled PPD speech study was null**
   (AUC 0.494, 0/16 cells surviving correction). On the same features, a site
   classifier reached AUC 0.89. The project must be designed so that a null is
   publishable, not fatal.
4. **NIMHANS cannot supply the sample.** Its perinatal clinic runs one half-day
   per week and explicitly redirects mild cases to GPs. Recruiting there builds
   a model with a hole in the middle of the severity distribution.
5. **No public multimodal PPD dataset exists.** Not one, in any language. The
   data problem is the project. Budget all effort there.

**The one-sentence thesis:**

> We will determine whether a leakage-controlled, multilingual, audio-first
> screening aid — designed for the Indian postnatal home visit and evaluated
> against interviewer-administered EPDS with calibration, fairness and an
> explicit abstention pathway — adds clinically useful information beyond a
> validated questionnaire, and we will report honestly if it does not.

---

## 1. The problem

Postpartum depression affects **22% of Indian mothers on screening instruments**
(95% CI 19–25; 38 studies, 20,043 women) and **12.5–18% on diagnostic
interview**. It is associated with impaired maternal functioning, poorer infant
development, and suicide — which accounted for **18.6% of maternal deaths in
Kerala in 2019–20**.

India has **no universal perinatal depression screening programme**. The EPDS is
validated in ten Indian studies with optimal cut-offs between **≥9 and ≥13**, but
it is used opportunistically, often administered verbally, and inconsistently
followed by referral. The National Mental Health Policy (2014) does not name
perinatal women; RMNCH+A omits mental health from its indicators.

The gap is not a missing questionnaire. It is:

- **recognition** — mild and moderate cases are missed, especially outside
  tertiary psychiatry;
- **triage** — a positive score does not tell a busy clinician what to do next;
- **equity** — tools are English-first and literacy-dependent, in a population
  where the highest burden is among women with the least access;
- **evidence** — no Indian-language, clinically anchored, externally validated
  PPD model exists.

---

## 2. What the research found

### 2.1 Clinical landscape (`research/01`)

| Fact | Implication |
|------|-------------|
| PPD is not a standalone DSM-5-TR diagnosis; it is MDD with peripartum onset (4 weeks), though practice uses 12 months | We must state our window explicitly |
| Indian EPDS validations: Tamil ≥9, Kannada ≥13 (antenatal), Marathi ≥13, Bengali ≥13, Hindi ≥9 (sens 70%), Gujarati ≥11, Assamese ≥13 | One global threshold is a fairness bug |
| No criterion-validated Telugu EPDS | Do not claim Telugu validation |
| Best screening contacts: HBNC days 14/21/28/42 and the 6-week check | Design for ASHA/ANM, not tertiary OPD |
| Risk factors: antenatal depression OR 4.58–7.70, prior depression OR 3.09, IPV OR 2.5–4.1, poor support RR 3.57, poor sleep OR 2.71 | These form the clinical baseline |
| Suicide ideation in 5–14% of perinatal depression; EPDS item 10 >0 is an independent red flag | Deterministic safety layer, not a model output |

### 2.2 Audio (`research/02`)

- Pooled accuracy across 105 studies is **0.81**, but the honest central estimate
  is **0.75–0.80**, with I² >94%.
- The only pre-registered PPD-specific study (n=316) returned **AUC 0.494**;
  a domain classifier on the same features returned **0.89**.
- **Timing and pause structure replicate**; mean F0 does not (−1.82 Hz, p=0.56);
  jitter/shimmer are measurement-noise-limited on consumer hardware.
- Text dominated acoustics in the best-powered perinatal study (0.860 vs 0.717).
- **ASR is the equity fault line:** real clinical WER is 39–72% (Hindi) and
  54–98% (Kannada). A text-dependent design fails the poorest mothers.
- Human transcription is affordable at research scale (~₹300–400 per
  participant); ASR only matters for deployment.

### 2.3 Video (`research/03`)

- Facial signal is real but small and fragile; all positive studies are n<100.
- Cross-corpus transfer collapses to 0.60–0.68.
- The best PPD paper captured video and **did not use it**.
- Detecting video ΔAUC ≥0.03 needs **1,200–1,500** participants.
- If pursued later: features only, on-device, 24-hour frame deletion; the
  mother–infant dyad is a better target than the solo face.

**Decision: video is not in v1.**

### 2.4 Text (`research/04`)

- Pooled accuracy 0.80, AUC 0.79, but I²=98.4%; transformers do not beat
  classical models.
- The portable signal is **symptom content**, not pronoun counts. LIWC-style
  features are structurally broken in Hindi/Telugu/Tamil (pro-drop languages).
- **Item-level modelling** (9–10 targets per participant) is the difference
  between n=300 being hopeless and workable.
- LLMs must be **offline feature extractors with human audit**, never the
  deployed scorer: 23.6% inconsistency across repeated calls, sycophancy shifts
  of 2.4–11.9 PHQ points, hallucinated evidence.
- No validated Hindi/Telugu/Tamil/Kannada PPD text model exists.

### 2.5 Clinical/tabular (`research/05`)

- Credible external AUC for clinical-only PPD models is **0.65–0.75**; anything
  ≥0.85 externally is a label artefact until proven otherwise.
- 10 of 13 development and 12 of 13 validation studies are high risk of bias
  (PROBAST).
- Penalised logistic regression matches or beats tree ensembles below ~1,000
  patients. Default to elastic net; benchmark XGBoost.
- **Do not SMOTE** at 15–20% prevalence; it breaks calibration.
- Riley sample size: ~1,000–2,000 patients for a 10–12 variable model — which is
  why the primary estimand is incremental value, not model development.

### 2.6 Fusion and evaluation (`research/06`)

- Only **5 of 66** DAIC-WOZ studies met minimal reproducibility standards.
- **All 189 DAIC-WOZ participants leak byte-identically into E-DAIC.**
- Interviewer prompts alone yield **0.90 F1**.
- Realistic multimodal gains are **0.02–0.09 AUC**, often non-significant.
- Late fusion is within noise of the best complex architecture in clinical
  benchmarks — and is the only design that degrades gracefully.
- **At n=300 we can only detect ΔAUC ≥0.05.** State this in advance.

### 2.7 Ethics and regulation (`research/07`)

- A silent research prototype (no output to clinician or mother) needs **IEC
  approval only**, not CDSCO.
- One DHR-registered lead EC under ICMR 2026 Single Ethics Review; 4–6 months to
  first participant is realistic.
- DPDP core duties apply from **13 May 2027**; SPDI 2011 and ICMR 2017 bind now.
- The research exemption does **not** cover a decision specific to a mother.
- Drop under-18 mothers from Phase 1 — the child-consent collision is unresolved.
- Tele-MANAS **14416**, 181, 1098, 112; do not print KIRAN (phased out).

### 2.8 Datasets (`research/08`)

- No public PPD multimodal dataset exists.
- Obtainable: DAIC-WOZ, E-DAIC, Androids (psychiatrist-diagnosed), MODMA, EATD.
- **MAASTHI** (IIPH Bangalore) has Kannada EPDS data, **CC0 on OSF** — the only
  openly licensed Indian perinatal EPDS dataset.
- NFHS has **no mental-health module**. Anyone citing NFHS depression prevalence
  is citing something that does not exist.
- Realistic 12-month asset: a single-site, audio-first cohort of ~120 mothers.

### 2.9 Prior art (`research/09`)

- **No voice-biomarker product has FDA clearance or CE mark for depression.**
- **Kintsugi shut down in February 2026** after ~$30M and four years of FDA
  pre-submission, then open-sourced its models. The science was publishable; the
  regulated path was not affordable.
- Ellipsis Health holds the blocking patent cluster (`US10748644B2` family).
- Academic research use is not infringement (India Patents Act s.47); shipping a
  product that practises the claim is.
- Defensible niches: audio-only code-mixed Indian-language triage; ASHA
  workflow; explainable abstention; perinatal confound handling.

### 2.10 Novelty (`research/10`)

- The field is **87.7% unimodal**, **<5% externally validated**.
- Every high AUC is single-site, random-split, self-report label.
- The combination, population and honest evaluation do not exist.
- Best first paper: **EPDS leakage audit / benchmark protocol** — needs no new
  data, shippable at month 9.
- Primary contribution: leakage-controlled multilingual multimodal model with
  held-out-site validation and decision-curve analysis.

### 2.11 Recruitment (`research/11`)

- NIMHANS: supervision partner, not recruitment engine.
- Best sites: **BBMP UPHC immunisation clinic** (mild, public, high volume) +
  **private maternity OPD** (moderate, insured) + NIMHANS (severe).
- Funnel: **375–465 invitations per 200 analysable** (46% attrition).
- 200 analysable ≈ 50 cases; enough for whole-sample AUC, not for
  severity-stratified claims.
- Compensation: ₹300–500 + travel, disclosed to IEC, handed privately.
- Pilot gate: refusal <40%, completion ≥80%, mild band ≥20%, session ≤45 min.

---

## 3. What this means for the project

### 3.1 The honest scope

We are **not** building a diagnostic device. We are building and evaluating a
**screening triage aid** whose output is a referral decision made by a human.

We are **not** claiming four-modality superiority. We are testing whether audio
and text add information beyond a strong clinical + EPDS baseline, in a
population where that has never been measured.

We are **not** chasing FDA/CE. Kintsugi's collapse is the cautionary tale: the
science is publishable; the regulated product path is not a student project.

### 3.2 The novelty claim (defensible today)

> *We present the first postpartum depression screening model developed and
> evaluated in Indian languages using ASHA-collected, code-mixed speech at the
> postnatal contact, benchmarked against interviewer-administered EPDS, with
> leakage-controlled ablation, published calibration, language-subgroup fairness
> and an explicit abstention pathway.*

Every clause is checkable. None overlaps Kintsugi (English, adult, call-centre,
defunct), Ellipsis (US payer care management) or Videra (US, self-report, 75%
prenatal).

### 3.3 The backup claim (if recruitment fails)

> *Reported PPD machine-learning performance is substantially inflated by EPDS
> leakage; we quantify the inflation and provide a benchmark protocol.*

This needs no new cohort. It can be written from public data plus the first 100
participants. It is the highest-certainty publication in the plan.

---

## 4. Decisions

These are proposed, to be ratified at the next team meeting.

| # | Decision | Rationale | Owner |
|---|----------|-----------|-------|
| D1 | **Primary label = blinded structured interview** (MINI-Plus or SCID-5-RV) at 6–12 weeks postpartum, with EPDS ≥13 as a secondary comparability label | EPDS as both input and target is circular; interview is the reference standard | Clinical lead |
| D2 | **Primary estimand = ΔAUROC** of full model vs clinical + EPDS baseline, with clustered bootstrap CI and permutation test | Answers the only question that matters: does any modality add value? | ML lead |
| D3 | **v1 modalities = clinical + audio + text.** Video is a pre-registered v2 ablation, not a feature | Evidence, ethics, cost, missingness | Team |
| D4 | **Recruit at 2 low-acuity sites + NIMHANS for severe/supervision** | Spectrum bias | Recruitment lead |
| D5 | **Phase 1 is silent** — no output to clinician or mother | Avoids CDSCO clinical-investigation pathway; ethically cleaner | PI |
| D6 | **Exclude under-18 mothers from Phase 1** | DPDP child-consent collision; separate sub-study later | PI |
| D7 | **Run a 12-month feasibility track and a 24-month validation track in parallel** | Publications de-risk recruitment; no single point of failure | Team |
| D8 | **Pre-register before recruitment** (OSF + CTRI observational) | Reviewers will ask; it disciplines the analysis | PI |

---

## 5. The solution

### 5.1 Product concept

A **clinician-in-the-loop triage aid** for the postnatal contact:

- 5–6 minute session: EPDS/PHQ-9 + 4 recording tasks + clinical checklist.
- Works **offline** on a shared tablet or ASHA phone.
- Output: risk band + modality contributions + explicit "insufficient
  information" state + suggested next step.
- **Never diagnoses, never reassures, never suppresses a safety flag.**
- Kannada/Hindi first; English supported; code-switching tolerated.
- Audio-first: no literacy requirement, no ASR dependency for the primary
  signal.

### 5.2 What it is not

- Not a consumer app.
- Not a chatbot therapist.
- Not a replacement for EPDS.
- Not a video surveillance tool.
- Not a diagnostic device.

### 5.3 System architecture (summary)

Two stages, no end-to-end transformer:

**Stage A — frozen/lightly-adapted encoders**
- Tabular: elastic-net logistic regression, 8–12 pre-specified variables.
- Audio: ~120 interpretable features (timing, pauses, F0 variability, energy)
  → L2 logistic regression; frozen Whisper/XLS-R embeddings as a second rung.
- Text: frozen MuRIL/IndicSBERT + linear probe; item-level multi-task heads.
- Video (v2 only): OpenFace AUs → summary features → ElasticNet.

**Stage B — availability-aware late fusion**
- Per-modality calibrated probabilities + mask + quality vector.
- ≤20-parameter logistic gate; modality dropout in training.
- Abstain when <2 modalities or all quality scores are bottom-decile.

**Safety layer** runs before and regardless of the model: EPDS item 10 >0,
psychosis, IPV, prior attempt → deterministic escalation.

Full detail: `docs/SYSTEM_DESIGN.md`.

---

## 6. Study design

### 6.1 Track A — feasibility (months 0–12)

| Item | Plan |
|------|------|
| Design | Prospective, single-arm feasibility and internal-validation study |
| n | 120–150 analysable |
| Sites | 1 BBMP UPHC immunisation clinic + 1 private maternity OPD |
| Label | EPDS ≥13 at 6–8 weeks (primary); MINI on a 30–50 subsample |
| Modalities | Clinical, audio, text (human transcription); optional 60-s video for a v2 sub-study |
| Endpoints | Consent rate, completion, usable recording rate, mild-band proportion, internal AUC with CI, calibration, abstention rate |
| Go/no-go | consent ≥50%, QC pass ≥70%, mild ≥20%, session ≤50 min, no serious adverse event |
| Output | Feasibility paper + locked protocol for Track B |

### 6.2 Track B — validation (months 12–24)

| Item | Plan |
|------|------|
| Design | Prospective diagnostic accuracy study, multi-site |
| n | 550–750 (≈100 interview-confirmed cases; 550–670 by prevalence, budget 750 with attrition) |
| Sites | 3 sites, one held out entirely for external validation |
| Label | Blinded MINI/SCID interview on all participants, 6–12 weeks postpartum |
| Modalities | Clinical + audio + text; video pre-registered ablation if funded |
| Endpoints | ΔAUROC, sensitivity at fixed specificity, PPV/NPV at local prevalence, calibration slope/intercept, net benefit, subgroup fairness |
| Output | Primary diagnostic accuracy paper + external validation |

### 6.3 Why two tracks

- Track A produces a publication and a defensible dataset within 12 months even
  if Track B never happens.
- Track B is the scientifically definitive study but needs funding, a faculty PI
  and 18+ months of recruitment.
- The pilot's data can be pooled into Track B if the protocol is unchanged
  (pre-register this decision now, or keep them separate).

---

## 7. Data strategy

### 7.1 Public data (months 0–3)

| Dataset | Use | Access |
|---------|-----|--------|
| DAIC-WOZ | Pipeline development, leakage audit | EULA, academic email, free |
| E-DAIC | Transfer test (not external validation) | Same portal |
| Androids | Clinically diagnosed speech; cross-lingual ceiling | Free, academic terms |
| MODMA | Mandarin clinical speech | Institutional email |
| MAASTHI (OSF) | **Kannada EPDS local prior + clinical baseline** | CC0 |
| EATD | Weak-label text+audio pretraining | GitHub |

**Rules:** no PPD claim from any of these; every result carries the sentence
*"Domain-general pretraining; PPD-specific validation deferred to the
prospective Bangalore cohort."*

### 7.2 Prospective data (months 4–24)

**Recording protocol (≤6 min):**
1. Free narrative: "Tell me about the last two weeks — how your days have been,
   and how you've been feeling." (60–90 s)
2. Birth narrative, optional if distressed (60–90 s)
3. Picture description, culturally familiar (60 s)
4. Reading passage, preferred language (60 s)
5. Sustained /a/ ×2 + counting 1–20 (30 s, exploratory)

**Metadata per session:** participant ID, site, date, postpartum week, language,
age, parity, gestation, delivery mode, education, EPDS items, PHQ-9, GAD-7,
MINI diagnosis, device, sample rate, room, SNR, speech fraction, consent
version.

**Storage:** audio ~19 MB per 10 min at 16 kHz; video ~15 MB per minute at 720p.
Audio-first cohort of 120 ≈ 5–15 GB; full video would be ≤120 GB.

### 7.3 Synthetic data

For pipeline tests, unit tests and demo files only. **Never** in a performance
claim, never as a test set. A model evaluated on synthetic data has been
evaluated on its own assumptions.

---

## 8. Recruitment and fieldwork

### 8.1 Sites

| Site | Role | Why |
|------|------|-----|
| BBMP UPHC / maternity home immunisation clinic | Mild, public, high volume | Where mild–moderate PPD actually sits |
| Private maternity OPD | Moderate, insured, high volume | Spectrum breadth |
| NIMHANS Perinatal Psychiatry | Severe anchor, supervision, reference standard | Credibility, not recruitment volume |
| St John's Urban Health Centre (potential) | Community/slum catchment | Academic-community partner |

### 8.2 Funnel (200 analysable)

| Stage | Base estimate |
|-------|---------------|
| Invited | 373 |
| Consented (70%) | 261 |
| Index session complete (85%) | 222 |
| Reference interview ≤14 days (90%) | 200 |

Plan for **375–465 invitations** and **46% attrition**.

### 8.3 Field rules

- Female RAs only for consent, interview and recording.
- Kannada working language; Hindi/Tamil/Telugu/Urdu for migrant clusters.
- Private room with a door, not a curtain.
- Session ≤45 minutes; baby present is normal; allow feeding breaks.
- ₹300–500 + travel, disclosed to IEC, handed privately to the woman.
- No per-recruit payments to ASHA workers; no promises of treatment.
- Two-person teams; live location to supervisor; no home visits after 17:30.

### 8.4 Go/no-go gates

**Week 4:** refusal <40%, completion ≥80%, session ≤50 min.
**Week 9:** mild band ≥20%, missingness <15%, audio QC pass ≥70%.
If either fails, change the site mix — more weeks will not fix a bad sampling frame.

---

## 9. Technical plan

### 9.1 Build order

1. **Week 1–2:** repository, data schema, QC gate, feature extraction on public
   data.
2. **Week 3–4:** clinical-only baseline on MAASTHI + public data; EPDS leakage
   audit harness.
3. **Month 2:** audio baseline (~120 features → logistic regression);
   permutation and domain-classifier controls.
4. **Month 3:** text baseline (TF-IDF → frozen MuRIL/IndicSBERT); prompt-only
   baseline.
5. **Month 4:** availability-aware fusion; calibration; abstention.
6. **Month 5–6:** end-to-end pipeline on pilot data; model card; datasheet.
7. **Month 6+:** iterate only after the pilot's QC report.

### 9.2 Non-negotiables

- Participant-level splits before any preprocessing.
- Nested CV; 15–20% locked test set.
- Permutation controls must return ≈0.5 before any positive result is believed.
- Domain classifier reported next to the depression model.
- Prompt-only baseline for text.
- Speaker-grouped CV for audio.
- Calibration plots and decision curves, not just AUROC.
- No saliency heatmaps in the main paper.

### 9.3 What would falsify the project

1. No modality beats clinical + EPDS with a CI excluding zero.
2. The noise control performs as well as the real modality.
3. Performance collapses under patient-level splitting.
4. Performance is explained by audio quality, language or site.
5. Labels cannot be collected reliably (κ < 0.70).

Any of these is a result, not a failure — provided it was pre-registered.

---

## 10. Ethics and safety

### 10.1 Pathway

- **Phase 1 silent:** no output to clinician or mother → IEC only.
- One DHR-registered lead EC under ICMR 2026 Single Ethics Review; site PI at
  each site.
- Faculty PI required; students are co-investigators.
- CTRI observational registration + OSF pre-registration.
- 4–6 months to first participant is realistic. Plan for it.

### 10.2 Consent

- Separate tick-boxes: audio, video, model training, publication of clips,
  future research.
- Explicit statement that voice and face remain identifiable after name removal.
- No spousal consent; ask her alone.
- Withdrawal: delete raw files within 30 days; exclude from future training;
  retrain on request where feasible.
- Low literacy: impartial witness, thumb impression, teach-back.

### 10.3 Safety layer

| Trigger | Action | Time |
|---------|--------|------|
| EPDS item 10 >0 | Same-day clinician contact and risk assessment | ≤24 h |
| Suicidal intent with plan/means | Do not leave alone; 112/psychiatry | 0–2 h |
| Psychosis/mania | Same-day psychiatric referral | 0–2 h |
| IPV disclosure | Private LIVES assessment; 181; no family involvement | Immediate |
| Infant safety concern | Paediatric review; POCSO s.19 if abuse | Same day |

Print **14416 (Tele-MANAS), 181, 1098, 112** on every consent form and ID card.
**Do not print KIRAN** — phased out.

### 10.4 Data governance

- Tiered: L0 raw (hospital-only), L1 pseudonymised, L2 de-identified, L3
  features/aggregates.
- India-region storage; hospital-held keys; no Colab, Drive or WhatsApp.
- Voice is a strong identifier: never claim anonymisation for raw audio/video.
- Model weights are sensitive; membership-inference test before release.

Full detail: `research/07-ethics-regulatory-india.md`.

---

## 11. Evaluation

### 11.1 Primary

ΔAUROC of full model vs **clinical + EPDS** baseline, patient-clustered
bootstrap 95% CI (2,000 resamples), permutation test on the modality block.

### 11.2 Secondary

Sensitivity at fixed specificity (0.80), PPV/NPV at local prevalence, calibration
slope/intercept, Brier score, decision-curve net benefit, subgroup performance
by language/site/education/parity, abstention rate and PPV in the high band.

### 11.3 Sample size

| Target ΔAUROC | Approx. n |
|---------------|-----------|
| 0.05 | ~320 |
| 0.03 | ~900 |
| 0.02 | ~2,000 |

At n=120–150 (Track A) we are estimating, not testing. At n=550–750 (Track B) we
can detect a large increment. **Say this in every abstract.**

Full detail: `docs/EXPERIMENT_PLAN.md`.

---

## 12. Team and workstreams

| Workstream | Owner | Deliverables |
|------------|-------|--------------|
| Clinical protocol & labels | Nisha + psychiatrist advisor | Protocol, labelling manual, severity rules, reference standard |
| Ethics & governance | Faculty PI + Nisha | IEC submission, consent forms, DSA, safety SOP, CTRI |
| Recruitment & fieldwork | Navami + female RAs | Site MoUs, pilot, tracker, data collection |
| Audio & text ML | Abhinav | Pipelines, features, baselines, ablation |
| Fusion, calibration, XAI | Abhinav + ML advisor | Fusion model, calibration, decision curves, reports |
| Data engineering | Abhinav | Storage, QC, de-identification, reproducibility |
| Translation & instruments | Kannada/Hindi translators + clinical advisor | Back-translated EPDS/PHQ-9/GAD-7, consent, scripts |

**Hire early:** two female Kannada-speaking RAs. They determine data quality
more than any model choice.

**Advisors to recruit:** one psychiatrist (reference standard, safety), one
obstetrician (site access), one statistician (sample size, calibration), one
patient/public representative (consent, burden).

---

## 13. Roadmap

### Phase 0 — Foundations (months 0–2)

- Ratify decisions D1–D8; appoint faculty PI.
- Freeze protocol v0.9; write labelling manual; run vignette calibration.
- Submit to lead EC; start DSA negotiations.
- Download DAIC-WOZ/E-DAIC; apply for Androids/MODMA; pull MAASTHI.
- Build repository, schema, QC gate.
- Draft pre-registration and TRIPOD+AI checklist.

**Gate 0:** protocol signed off by ≥2 clinicians; IEC submitted; public-data
pipeline reproduces a published baseline.

### Phase 1 — Pilot setup (months 2–4)

- Translate and back-translate instruments; cognitive-test with 5 women.
- Hire and train 2 RAs; dry run at Site A.
- Finalise consent, safety SOP, referral directory.
- Build audio/text baselines on public data.
- Draft EPDS leakage audit paper.

**Gate 1:** IEC approval; ≥2 sites with written permission; dry run ≥90%
complete forms.

### Phase 2 — Pilot (months 4–7)

- Recruit 120–150 at two sites.
- Weekly QC; monthly IEC report.
- Iterate protocol only via amendment.
- Lock dataset at week 12.

**Gate 2:** consent ≥50%, QC pass ≥70%, mild ≥20%, session ≤50 min, zero
unresolved safety incidents.

### Phase 3 — First papers (months 7–12)

- Submit EPDS leakage audit / benchmark protocol (ML4H or JMIR MH).
- Submit feasibility paper (JMIR Research Protocols or medRxiv).
- Freeze Track B protocol; apply for funding.
- External site negotiation.

**Gate 3:** one paper submitted; Track B funded or self-funded plan approved.

### Phase 4 — Validation (months 12–24)

- Recruit 550–750 across 3 sites, one held out.
- Blinded reference interviews on all participants.
- Pre-registered primary analysis.
- External validation; fairness analysis; decision curves.
- Submit primary paper (JMIR Mental Health / IEEE JBHI).

**Gate 4:** ≥100 interview-confirmed cases; external AUC with CI; calibration
acceptable; manuscript submitted.

### Phase 5 — Translation to practice (months 24+)

- Silent-mode deployment at one site (DECIDE-AI).
- ASHA workflow study.
- Regulatory classification opinion if any output reaches clinicians.
- Open-source code, model card, datasheet; de-identified features under DSA.

---

## 14. Next 90 days

### Weeks 1–2

- [ ] Team meeting: ratify D1–D8; assign owners.
- [ ] Appoint faculty PI; confirm NIMHANS supervision arrangement.
- [ ] Create repo, data schema, `docs/` index; set up encrypted storage.
- [ ] Download DAIC-WOZ/E-DAIC; request Androids, MODMA; pull MAASTHI.
- [ ] Draft one-page concept note for sites.

### Weeks 3–4

- [ ] Protocol v0.9 circulated to clinical advisors.
- [ ] Labelling workshop scheduled; vignettes drafted.
- [ ] Translations commissioned (Kannada, Hindi).
- [ ] Build QC gate + audio feature extractor on DAIC-WOZ.
- [ ] Draft EPDS leakage audit protocol.

### Weeks 5–6

- [ ] Labelling workshop held; kappa computed; manual v1.
- [ ] Ethics package assembled (PIS, ICF, DMP, safety SOP, DSA draft).
- [ ] Site visits: BBMP UPHC, private maternity, St John's.
- [ ] Clinical-only baseline on MAASTHI.
- [ ] Audio baseline with permutation + domain controls.

### Weeks 7–8

- [ ] IEC submission.
- [ ] Consent forms back-translated and cognitive-tested with 3 volunteers.
- [ ] Hire RAs (or shortlist).
- [ ] Text pipeline rung 0 (TF-IDF) on public transcripts.
- [ ] Pre-registration draft.

### Weeks 9–12

- [ ] Respond to IEC queries.
- [ ] Dry run at Site A with staff role-play.
- [ ] Finalise devices, mics, storage.
- [ ] Submit EPDS leakage audit abstract to ML4H.
- [ ] Team retrospective: what did we learn, what changes.

**End of 90 days:** IEC submitted, protocol frozen, public-data pipelines
running, pilot site ready, first paper drafted.

---

## 15. Budget (indicative, INR)

### Pilot (120–150 participants, 6 months)

| Item | Estimate |
|------|----------|
| 2 RAs × 6 months × ₹25,000 | ₹3,00,000 |
| Devices (3 tablets + mics) | ₹1,00,000 |
| Translation/back-translation | ₹75,000 |
| Participant reimbursement (140 × ₹500) | ₹70,000 |
| Reference interviews (140 × ₹500) | ₹70,000 |
| Transcription (140 × ₹350) | ₹49,000 |
| IEC fees | ₹25,000 |
| Software/cloud | ₹30,000 |
| Travel | ₹40,000 |
| Contingency 10% | ₹76,000 |
| **Total** | **~₹8.3 lakh** |

### Validation (600 participants, 18 months)

| Item | Estimate |
|------|----------|
| 3 RAs × 18 months × ₹25,000 | ₹13,50,000 |
| Devices/mics | ₹1,50,000 |
| Translation | ₹1,00,000 |
| Reimbursement (600 × ₹500) | ₹3,00,000 |
| Reference interviews (600 × ₹600) | ₹3,60,000 |
| Transcription (600 × ₹400) | ₹2,40,000 |
| IEC/site fees | ₹1,00,000 |
| Cloud/compute | ₹1,00,000 |
| Travel | ₹1,00,000 |
| Statistician/advisor honoraria | ₹1,00,000 |
| Contingency 10% | ₹2,80,000 |
| **Total** | **~₹30.8 lakh** |

*These are planning estimates, not quotes. Device and cloud costs need vendor
quotes; RA salaries need institutional norms.*

---

## 16. Publication plan

| # | Paper | Data | Venue | Target |
|---|-------|------|-------|--------|
| 1 | EPDS leakage audit / benchmark protocol for PPD ML | Public + pilot | ML4H workshop or JMIR Mental Health | Month 9–12 |
| 2 | Feasibility of ASHA-collected audio-first PPD screening in Karnataka | Pilot | JMIR Research Protocols / medRxiv | Month 10–14 |
| 3 | Leakage-controlled multilingual multimodal PPD screening: diagnostic accuracy | Track B | JMIR Mental Health / IEEE JBHI | Month 20–24 |
| 4 | Fairness and calibration by language and education | Track B | Asian Journal of Psychiatry / npj Digital Medicine | Month 24+ |
| 5 | Silent-mode deployment and alert burden | Deployment | DECIDE-AI report / JMIR mHealth | Month 24+ |

**Sequence logic:** Paper 1 de-risks the programme and establishes priority.
Paper 2 proves the fieldwork is real. Paper 3 is the main contribution. Papers 4
and 5 are the clinical-translation layer.

**Never claim:** "95% accuracy", "outperforms clinicians", "validated in Indian
mothers" before Track B.

---

## 17. Risks

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Ethics approval delayed >6 months | High | High | Submit early; public-data work in parallel; single EC |
| Only severe cases recruited | High | High | Immunisation clinic + private OPD; gate on mild ≥20% |
| Too few participants | High | High | Two-track design; feasibility paper; enrichment with pre-registered weighting |
| Null result on audio | Medium | Medium | Pre-register; frame as legitimate finding; text/clinical still contribute |
| Labels unreliable | Medium | High | Labelling workshop; blinded interview; κ target; adjudication |
| Model learns site/device | High | Medium | Domain classifier; speaker-adversarial; external site |
| ASR unusable | High | Medium | Human transcription for research; audio-first design |
| Video refused | High | Low | Video out of v1 |
| Team bandwidth | Medium | High | Ruthless scope; one primary contribution |
| Funding shortfall | Medium | High | Pilot first; grant applications; institutional support |
| Overclaiming | Medium | High | TRIPOD+AI; pre-registration; external validation before strong claims |

---

## 18. What success looks like

**At 12 months**
- A protocol approved by an IEC.
- 120+ women recruited, ≥70% usable recordings, ≥20% mild.
- A reproducible pipeline on public data.
- One paper submitted.
- A clear go/no-go for Track B.

**At 24 months**
- 550–750 women with blinded interview labels.
- An external validation at a held-out site.
- Calibration and decision curves that a clinician can interpret.
- A manuscript reporting whether each modality earned its place.
- A dataset and codebase that other Indian groups can reuse.

**What failure looks like**
- A model with AUC 0.95 on synthetic data and no real patients.
- A paper claiming four-modality superiority with no ablation.
- A demo that never touched a clinic.
- A dataset that cannot be shared because consent was too narrow.

---

## 19. Open decisions for the team and doctors

1. **Label:** interview-confirmed MDD vs EPDS ≥13. (Recommendation: interview
   for Track B; EPDS for Track A with MINI subsample.)
2. **Window:** 6–12 weeks vs 0–12 months. (Recommendation: 6–12 weeks primary;
   0–12 months secondary.)
3. **Severity:** do we report mild/moderate/severe, and who assigns it?
4. **Sites:** which two sites will actually sign?
5. **Video:** do we collect it for a v2 sub-study, or defer entirely?
6. **Funding:** who pays for RAs and reference interviews?
7. **Authorship:** who is first author on which paper?
8. **Data sharing:** what can be released, and under what agreement?

---

## 20. Document index

| Document | Purpose |
|----------|---------|
| `plan.md` | This document — the master plan |
| `docs/PROJECT_CHARTER.md` | Mission, scope, principles, success criteria |
| `docs/CLINICAL_PROTOCOL.md` | Draft protocol for IEC submission |
| `docs/EXPERIMENT_PLAN.md` | Estimand, ablations, statistics, pre-registration |
| `docs/SYSTEM_DESIGN.md` | Architecture, fusion, safety layer, privacy |
| `docs/DATA_DICTIONARY.md` | Clinical/tabular variables and coding |
| `docs/SAFETY_SOP.md` | Escalation, suicide risk check, IPV, documentation |
| `docs/CONSENT_KIT.md` | Consent clause bank, low-literacy script, audit |
| `docs/RESEARCH_QUESTIONS.md` | Open questions and owners |
| `docs/GLOSSARY.md` | Clinical, regulatory and ML terms |
| `docs/90_DAY_PLAN.md` | Week-by-week plan for the first quarter |
| `docs/surveys/00-index.md` | Survey instruments index |
| `docs/surveys/01-clinician-needs-assessment.md` | 50-item clinician survey |
| `docs/surveys/02-doctor-interview-guide.md` | Semi-structured interview guide |
| `docs/surveys/03-site-feasibility-questionnaire.md` | Site assessment |
| `docs/surveys/04-labeling-protocol-workshop.md` | Ground-truth workshop |
| `docs/surveys/05-patient-pilot-instrument.md` | CRF, EPDS, recording protocol |
| `docs/surveys/06-frontline-worker-survey.md` | ASHA/ANM/AWW survey |
| `research/01`–`research/11` | Evidence memos with citations |
| `research/README.md` | Research library index |

---

## 21. The one thing to remember

The hard part is not the model. It is **the label, the sample, and the
honesty of the evaluation**.

A team that recruits 120 representative mothers, labels them properly, runs a
leakage-free ablation, reports calibration and decision curves, and publishes a
null result has done more for Indian perinatal mental health than a team that
reports AUC 0.95 on synthetic data.

Build accordingly.
