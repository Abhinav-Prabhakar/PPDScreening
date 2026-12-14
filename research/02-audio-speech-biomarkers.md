# 02 — Audio / Speech Biomarkers for Depression and PPD

Technical reference memo. Reading rule: **case-control accuracy with speaker-independent CV is weak evidence; leakage-controlled, site-independent validation is strong evidence.** Most of this literature is the former.

---

## 1. Evidence base

- **Cummins et al. 2015** (*Speech Communication* 71:10–49, doi:10.1016/j.specom.2015.03.004) — canonical review; accuracies cluster **50–90%**; concludes datasets are too small and most results are not speaker-independent.
- **Low, Bentley & Ghosh 2020** (*Laryngoscope Investig Otolaryngol* 5:96–116, PMID 32128436) — 127 studies; 63% built models, **37% did null-hypothesis testing only**; no longitudinal work.
- **Maran et al. 2025** (*JMIR Ment Health* 12:e67802, PMID 41124683) — 3-level meta-analysis, **105 studies**. Pooled *highest* accuracy 0.81 (0.79–0.83), sens 0.84, spec 0.83; pooled *lowest* in those same studies 0.66 (0.63–0.69). I²>94%. Honest central estimate ≈0.75–0.80, not 0.95.
- **Lu et al. 2025** (*BMC Psychiatry* 25:1190, doi:10.1186/s12888-025-07628-z) — 25 studies with subject-level splits: TML AUC **0.89**, DL **0.91**, difference **not significant** (p=0.86). English specificity 0.90 vs Chinese 0.81. Cites Liu et al. 2024 (*JAMIA* 31:2394–2404): **handcrafted > end-to-end (0.89 vs 0.82)**.
- **Cantor-Cutiva et al. 2026** (*Depress Anxiety* 2026:5592230, PMID 42038195) — 17 studies; mean-F0 **−1.82 Hz, ns (p=0.56)**; 8/17 weak, 1/17 strong. The most-reported feature has a pooled effect indistinguishable from zero.
- **Martínez-Nicolás et al. 2025** (*Front Psychol* 16:1715538, PMID 41459266) — older adults: consistent slower rate, longer/more pauses, reduced intensity; **inconsistent F0 and formants**, sex-dependent.

**Effect sizes where reported.** Lin et al. 2026 (*Nat Commun* 17:7886, doi:10.1038/s41467-026-74122-9), n=1,816: only **26 of 6,373** features separated groups across all splits at d>0.5 (largest weighted **d=0.749**); a demographics-only baseline reached **AUC 0.647/0.711**; performance **plateaus at ~80 s** of audio.

**Studies that reset priors**

- **Wiley et al. 2026** (*JMIR* 28:e105737, PMID 43038548) — n=316 pregnant women, 4 tasks, **375 acoustic descriptors**, leakage-controlled CV, permutation negative controls, pre-registered 16-cell task×outcome grid. Pre-registered outcome **AUC 0.494 (0.431–0.560)**; **0/16 cells survived BH**; no transfer to DAIC-WOZ (0.505) or E-DAIC (0.478). A classifier separating prenatal from external recordings using the *same 20 features* reached **AUC 0.89** — domain is far more learnable than depression.
- **Kintsugi DAM** (open-source, Whisper fine-tuned on ~863 h / ~35k people) applied without refitting to the same women: **0.510 vs PHQ-8**, **0.645 vs mEPDS-9**. Same women, same audio, different questionnaire → ΔAUC 0.135. The biomarker partly tracks the instrument.
- **Griffin et al. 2026** (*Womens Health Rep* 7, PMID 42539323), n=275, industry (Videra): combined AUC 0.886, but **acoustic-only AUC 0.717 vs text-only 0.860**. Text carried the signal.
- **Ooba et al. 2025** (*Discov Ment Health* 5:12, PMID 39920468), n=172 (23 any psychiatric dx): AUC 0.82 vs EPDS 0.74 — but the test set had **6 positives**.

---

## 2. Acoustic features and direction of effect

**Tier A — replicated direction, use as primary**
- **Speech rate / articulation rate** ↓ — compute on *voiced time*, not wall clock.
- **Pause duration, count, percent pause time, pause variability** ↑ — most consistently discriminative; fix and report the VAD threshold.
- **Intensity / RMS energy, intensity variability** ↓.
- **F0 variability (SD, range, IQR)** ↓ — small, sex-dependent. **Do not use mean F0** (null).
- **Voicing ratio / phonation-time ratio** — cheap and robust.

**Tier B — discriminative, not interpretable**
- **MFCC 1–13 + deltas, log-mel, spectral subband centroids** — the workhorse of every strong handcrafted system (Lin 2026; Han 2026). They encode vocal tract *and channel*.
- **Spectral tilt / slope / flattening** — the classic "flat, toneless voice"; moderate support, strongly channel-dependent.
- **HNR, CPP/CPPS** — better for excluding dysphonia than for detecting depression.

**Tier C — report, don't rely on**
- **Jitter/shimmer** — need ≥3–5 s sustained phonation, low noise, stable F0 tracking. Case/control differences in Cantor-Cutiva's tables are 0.01–0.1%, below measurement noise on consumer hardware.
- **Formants** — sex- and language-dependent; directions reverse between men and women in the older-adult review.
- **Breathy/creaky voice** (H1–H2, NAQ, OQO, creak probability) — theoretically motivated, empirically thin, distance-sensitive.

If the model is driven by jitter and shimmer, it is a room-acoustics detector.

---

## 3. PPD-specific and perinatal speech work

Thin but no longer empty: ~5 peer-reviewed quantitative studies, all 2025–2026, none replicated, no public dataset.

| Study | Population | n | Modality | Features/model | Key result | Limitation |
|---|---|---|---|---|---|---|
| Low et al. 2011, *IEEE TBME* 58:574 (PMID 21075715) | Australian adolescents | 139 (68/71) | Audio, family interaction | Prosodic, cepstral, glottal, TEO; GMM/SVM | TEO 81–87% male, 72–79% female | Adolescent, single cohort, not perinatal |
| Lin et al. 2026, *Nat Commun* 17:7886 | Chinese MDD vs HC, multicentre | 1,816 (910/906) | Real-world devices | 6,373 openSMILE; Whisper/HuBERT/WavLM; speaker-adversarial | Whisper **0.932 int / 0.879 ext**; openSMILE 6–8 pts lower | Not perinatal; case-control |
| Wiley et al. 2026, *JMIR* 28:e105737 | US pregnant, 22±1 wk | 316 | 4 browser tasks | 375 descriptors + embeddings; leakage-controlled | **AUC 0.494**; 0/16 survive; no transfer | Prenatal; online panel; self-report |
| Griffin et al. 2026, *Womens Health Rep* 7 | US pregnant/postpartum | 275 (208/67) | Smartphone video, 1 prompt | Whisper→DeBERTa; HuBERT embeddings; ElasticNet | Combined 0.886; **acoustic-only 0.717** | Industry; self-report; one prompt |
| Ooba et al. 2025, *Discov Ment Health* 5:12 | Japanese, 1-mo checkup | 172 (23 dx) | Clinic conversation, 22 kHz | Mel-spectrogram → EfficientFormerV2 | AUC 0.82 vs EPDS 0.74 | 6 positives in test; any dx |
| Han et al. 2026, *Front Public Health* 14:1906621 | Chinese postpartum, pre-discharge → EPDS d42 | 64 (32/32) | Tablet picture description | 65 librosa features + 7 risk factors; GroupKFold | Voice-only RF **0.860**; fusion 0.871 (ns) | Balanced 1:1; single site; no external |
| Mazur et al. 2025, *Ann Fam Med* 23:60 (PMID 39805690) | US/Canada, social media | 14,898 | ≥25 s free speech, phone | Kintsugi Voice v1 (proprietary) | Sens 71.3 / spec 73.5 vs PHQ-9≥10 | Industry; self-report; no held-out site |

**Reading of the table.** The only leakage-controlled, pre-registered PPD-specific study is **null** (Wiley). Every positive result is small, single-site, or industry-authored. The best-powered perinatal result (Griffin) puts most signal in **language**; the best-powered general result (Lin) needed **1,816 diagnosed participants** plus adversarial speaker invariance. Han 2026 is the closest feasible template, but n=64 with hand-balanced classes inflates PPV — "promising, unvalidated".

**Industry: peer-reviewed vs marketing.** Kintsugi's *Annals of Family Medicine* paper is peer-reviewed but uses self-report labels and a convenience online sample; its model independently scored **0.51 against PHQ-8 in pregnant women**. Ellipsis Health has peer-reviewed feasibility work (*Front Psychol* 2022:811517, AUC 0.82 vs PHQ-8/GAD-7 in seniors) plus company-reported deployments. Videra's paper is peer-reviewed and candid about acoustics losing to text. Treat any vendor AUC ≥0.85 as unvalidated until independently reproduced.

**Gap:** no peer-reviewed study of speech acoustics in postpartum depression in an Indian language, and no public PPD speech corpus in any language. [UNVERIFIED — absence of evidence from PubMed/ACL/arXiv searches, not proof of absence.] That is both the opportunity and the risk.

---

## 4. Confounders specific to postpartum women

**"Tired mother" vs "depressed mother"**
- Thoret et al. 2024 (*PLoS Comput Biol* 20:e1011849, PMID 38315733): 22 women, two nights ≤3 h sleep, same text. Population-level **LOSO balanced accuracy 0.56**; within-subject **0.86** — and the *direction* of change was **opposite across individuals**.
- So fatigue effects **do not generalise across speakers**, and a between-subject depressed-vs-control model cannot learn a shared "tired voice" direction. But the within-subject signal is strong, so longitudinal/personal-baseline models will largely learn sleep.
- Control: hours slept, awakenings, PSQI/EPDS item 7, infant age, feeding mode. Fit a **competing "sleeps <5 h" model** and report whether PPD adds anything over it.

**Hormonal change.** Pregnancy alters vocal fold tissue (estrogen → epithelial thickening, progesterone → oedema) and respiratory mechanics. One prospective study (PMID 33787432) found significant changes in MPT, intensity, and voice turbulence index but **no significant change in NHR, jitter, or shimmer**; others (PMID 25913751; 35662512) report trimester-dependent F0 and MPT shifts. The phonatory baseline moves during the study window — record **weeks postpartum** and stratify or restrict.

**Infant crying and household noise.** Ooba et al. recorded natural checkup conversations with infants present and needed **Demucs separation plus manual Audition cleanup** — the realistic labour cost. Fan noise is stationary and tonal (~50/100 Hz in India) and corrupts F0/HNR specifically. Mitigate with a quiet-room protocol, an **SNR/clipping QC gate**, and a **target-speaker check**.

**Code-switching, accent, channel.** Bangalore mothers switch Kannada/English, Tamil/English, Telugu/English mid-answer, breaking ASR and phone-level rate features. Accent and channel are the strongest nuisance variables: Wiley's domain classifier hit **0.89** on the same features the depression model used; Bailey & Plumbley 2021 (arXiv:2010.15120) showed gender bias inflates DAIC-WOZ results. Consumer phone mics high-pass below ~100 Hz and apply AGC/noise suppression — **AGC destroys intensity features, noise suppression destroys HNR and spectral tilt**, potentially more than the depression effect. Fix the device, disable processing, record a calibration passage per session.

**What published pipelines actually do:** Lin 2026 uses adversarial speaker classification + a gender embedding (the most serious control in the literature; it needed 1,816 participants). Wiley 2026 uses leakage-controlled CV, permutation controls, IPW for demographics, and reports domain-classification AUC as a confound diagnostic — but collects no sleep measure. Han 2026 matches on demographics but puts **postpartum sleep quality inside the predictor set**, making the model partly a sleep questionnaire.

---

## 5. Feature extraction tooling

| Toolkit | Version | Features | Licence | Notes |
|---|---|---|---|---|
| **openSMILE** | core 3.0.x; PyPI wrapper **2.6.0** | **eGeMAPS v02: 88**; **ComParE_2016: 6,373** | **audEERING Research Licence — non-commercial**; product use needs a paid licence | Default for comparability; a real constraint for a startup |
| **COVAREP** | v1.4.x (~2018) | ~70+ descriptors: F0/SRH, NAQ, OQO, H1–H2, PSP, MDQ, formants, GCI | Per-algorithm licences, GPLv3-compatible | MATLAB; good glottal science, poor ergonomics. [count approximate — UNVERIFIED] |
| **praat-parselmouth** | **0.4.7** | Pitch, jitter, shimmer, HNR, formants, intensity, pulses, MFCC | **GPL-3.0** | Best perturbation/voice-quality tool; copyleft if you ship a linked binary |
| **librosa** | **1.0.1** | MFCC, log-mel, RMS, ZCR, spectral shape | **ISC** | Used by Han 2026; no licence friction; not clinical-grade for perturbation |
| **torchaudio** | **2.11.1** | Kaldi fbank/MFCC, resampling, VAD, spectral ops, GPU | **BSD-2** | Good differentiable front-end for SSL fine-tuning |
| **Whisper** | large-v3 = 1.55 B | Encoder embeddings (1280-d) + transcripts + timestamps | **MIT** | Best multilingual all-rounder |
| **wav2vec2 / HuBERT / WavLM** | via `transformers` 5.x | Base/large/XLS-R, 768/1024-d frames | Code Apache-2.0; check each checkpoint card | Needed for comparability with Lin 2026; XLS-R for multilingual |

If licence cleanliness matters, build the product path on **librosa + parselmouth + torchaudio + Whisper**, and use openSMILE eGeMAPS only for benchmark comparability. eGeMAPS' 88 features are the right *size* for n≈100; ComParE's 6,373 is guaranteed overfit. Pin versions and store the extraction config hash — GeMAPS definitions shifted between openSMILE 2.x and 3.x.

---

## 6. Representation learning

- **Best available head-to-head** (Lin 2026, n=1,816, clinical dx): **Whisper > WavLM > HuBERT > openSMILE+CatBoost**. Whisper 0.932 internal / 0.879 external; WavLM and HuBERT degraded significantly out-of-domain (DeLong p=0.007, 0.001); openSMILE was 6–8 AUC points lower, gap largest in *sensitivity*. Whisper also calibrated best (Brier 0.144) and tracked severity best (r=0.662 with HAM-D).
- **Counter-evidence.** Gosztolya et al. 2024 (Interspeech, doi:10.21437/Interspeech.2024-995) found wav2vec 2.0 embeddings "mediocre" on pathological speech while **ComParE functionals consistently won**, noting "the number of features correlates surprisingly well with classification performance". Griffin's frozen mean-pooled HuBERT gave 0.717; Wiley's 375 good handcrafted features gave chance. **The backbone is not the deciding factor; the readout and the validation are.**
- **Readout matters more than the encoder.** Mean-pooling the final layer is weakest; use mean+std over layers 6–24, attention pooling, or a small trainable head. Lin's gain came from Whisper + adversarial training + gender conditioning, not Whisper alone.
- **Fine-tuning beats frozen probes only when n is large.** With n<300, use a regularised linear probe; full fine-tuning of 300 M–1.5 B parameters on 200 samples memorises speakers. LoRA/adapter tuning (rank 8–32) is the pragmatic middle.
- **Language coverage decides the backbone**: Whisper and XLS-R have seen Hindi, Tamil, Telugu, Kannada; wav2vec 2.0 base/large are English-only.
- **Speaker-adversarial training is not optional at our scale** — otherwise the representation encodes speaker, device, and site, which is what Wiley's 0.89 domain AUC demonstrates.

---

## 7. Speech tasks and elicitation protocol

| Corpus | n | Language | Tasks | Label |
|---|---|---|---|---|
| **DAIC-WOZ** | 189 (107/35/47) | English | Interview with virtual agent, 7–33 min, 16 kHz | PHQ-8 |
| **AVEC 2013/2014** | 84 subjects, 300 recordings | German | Human-computer interaction; read + free response | BDI-II |
| **MODMA** | 53 (24 MDD / 29 HC) | Mandarin | Interview, reading, picture description | PHQ-9, clinical dx |
| **Wiley 2026** | 316 | English | 10 s soundcheck; 1 min pregnancy narrative; 2 min reading; 1 min opinion | PHQ-8 + mEPDS-9 |
| **Han 2026** | 64 | Mandarin | Picture description (3 images) | EPDS at 42 d |

**Which task wins.** Free speech dominates: 72.4% of 105 studies (Maran 2025); reading 36.2%, counting 2.9%, vowels 1.9%. Meta-regression found no significant task effect — that reflects heterogeneity, not equivalence. Best within-study comparison (Wiley, same women/session): Kintsugi scored **0.653 spontaneous pregnancy narrative > 0.597 open-ended opinion > 0.544 scripted reading**, tracking similarity to its training distribution. Lin 2026: open vs closed questions gave comparable AUC (0.831 vs 0.848) with different operating points; prompt valence made no difference. **Keep a reading task anyway** — it is the only content-controlled, cross-language-comparable condition and the only valid basis for perturbation measures.

**Recommended protocol (≤6 min)**
1. Consent + EPDS + confound battery (~2 min).
2. **Free speech, 60–90 s**: "Tell me about the last two weeks — how your days have been, how you've been feeling." Neutral, non-leading.
3. **Picture description, 60 s**: culturally familiar neutral image (market, bus stand, family meal). No literacy requirement.
4. **Read passage, 60 s** in the preferred language/script.
5. **Optional /a/ ×3, 3–5 s** for jitter/shimmer/HNR — exploratory only.
6. **Recording**: ≥16 kHz (48 kHz preferred), 16-bit mono WAV, cardioid USB mic or one fixed phone model at 20–30 cm, quiet room, fan off, **<40 dB**, no AGC/noise suppression, device + room in metadata, keep raw + 16 kHz copy.

Do **not** use a clinical interview as the elicitation: interviewer behaviour and question order become features you cannot reproduce at scale.

---

## 8. Indian-language considerations

**Corpora.** No PPD-labelled Indian-language speech corpus exists as far as this search found. Closest: the **DravidianLangTech 2026 shared task** on depression detection from Tamil and Malayalam speech (ACL 2026.dravidianlangtech-1.13; binary labels, controlled-room recordings, macro-F1); an **Indic-Bengali** depression dataset (Aalborg University work); and general corpora — **Kathbath** (~1.6k h, 12 languages), **IndicVoices**, **Shrutilipi**, **Common Voice**, **FLEURS** — useful for ASR adaptation and SSL continued-pretraining, useless as labels.

**ASR is the decisive constraint.** WER on *real clinical interview audio* (162 recordings, phone-recorded in busy wards; arXiv:2512.10967):

| Model | Hindi | Kannada |
|---|---|---|
| Whisper large-v3 | 71.7% | 98.6% |
| IndicWhisper | 70.3% | 97.1% |
| Sarvam Saarika-2.5 | 39.0% | 54.4% |
| Google STT | 85.6% | 94.9% |
| Gemini 2.5 Pro | 18.5% | 35.0% |

On clean read benchmarks it is far better: IndicWhisper averages **13.6% WER on Hindi** (Kathbath 10.3, FLEURS 11.4) but **26.8% on Gramvaani** (spontaneous telephone). On accented Hindi (Lahaja), Whisper-large-v3 is 32.4% and a fine-tuned IndicASR 14.3%.

**Implication:** a text branch is not viable for vernacular spontaneous speech today. Depending on transcription means working for English-educated participants and failing the population with the highest PPD burden — an equity failure baked into the architecture. **Acoustic features are the language-robust asset**; timing, energy, and F0 variability need no transcript. If we use text, restrict to English/code-mixed English or budget for human transcription of a few hundred samples.

**Are acoustic features language-robust?** Partly. **Timing and energy** are the most portable. **F0 is not**: tonal languages embed lexical tone in F0, which is why Lu 2025 found specificity 0.90 (English) vs 0.81 (Chinese) — but Hindi, Kannada, Tamil, Telugu are **non-tonal**, a genuine advantage over Mandarin work. **Speech-rate norms differ** (syllable-timed Dravidian vs stress-timed English), so use within-language, within-sex z-scores or model language as a covariate. **Formants** differ by language and sex; never pool raw values. **Code-switching** changes phonotactics, rate, and F0 range within an utterance — restrict to one language per recording, add language-mix proportion as a covariate, or report performance by language group.

---

## 9. Recommended baseline architecture and experimental ladder

```
audio (16 kHz WAV)
 ├─ QC gate: duration, SNR, clipping, VAD ratio, target-speaker → reject/re-record
 ├─ VAD → voiced segments; voiced-time, pause structure
 ├─ A (interpretable): eGeMAPS-88 or licence-free equivalent
 │     + Praat voice quality (F0, jitter, shimmer, HNR)
 │     + VAD timing (rate, pause count/duration, voicing ratio)
 │     → ~120-d → L2 logistic regression (class-weighted)
 ├─ B (representation): Whisper-large-v3 or XLS-R-300m
 │     → mean+std pool layers 6–24 → linear probe / LoRA head
 │     → speaker-adversarial gradient reversal
 ├─ C (optional): transcript → LaBSE/IndicBERT
 └─ Late fusion of calibrated probabilities → EPDS band, not a diagnosis
```

Non-negotiable: **speaker-grouped CV** (`GroupKFold` on participant ID); all preprocessing/selection/scaling **inside the fold**; **permutation negative controls** (shuffled labels, random features, joint shuffle) must return ≈0.5 before any positive result is believed — this is what caught Wiley's null; report **AUROC + bootstrap CI + sensitivity at 80% specificity + calibration + decision curve**; report a **nuisance model** (age, parity, sleep hours, device) and a **domain classifier** on the same features.

| Stage | Method | Data needed | Establishes | Expected |
|---|---|---|---|---|
| **0. Protocol + QC** | 3 tasks, QC gate, confound battery | 30–50 (pilot) | Pipeline runs, audio usable | 20–30% rejection is normal |
| **1. Handcrafted + classical** | ~120 features → L2 LR / linear SVM; nested 5-fold GroupKFold | **≥60–100 total** for 2–5 features; 150–250 for 20+ | Whether *any* signal exists, and where | AUC 0.60–0.70 honestly; ≥0.85 here means leakage |
| **2. Frozen SSL + probe** | Whisper/XLS-R embeddings, mean+std pooled → LR/MLP | **≥150–250**, speaker-grouped | SSL vs handcrafted at equal n | 0.65–0.75; usually +0.03–0.08 |
| **3. Fine-tuned SSL** | LoRA/adapter; gain/speed/noise/SpecAugment; speaker-adversarial | **≥400–600**, multi-site | Generalisation vs site-fitting | 0.75–0.85 internal; −0.05–0.15 external |
| **4. Fusion + clinical** | Late fusion audio + text + covariates; modality ablations | **≥600–1,000**, ≥2 sites | Incremental value; fairness by language | Text dominates on good transcripts; acoustics for vernacular speakers |

Data heuristics, not laws: logistic regression needs ~10–20 events per selected variable (5 features × 15 ≈ 75/class); a linear probe on 768–2,560 dims tolerates n≈150–250 with strong regularisation; fine-tuning 10⁷–10⁹ parameters needs thousands of samples or heavy parameter-efficient tuning plus augmentation.

---

## Implications for our project

- **Reframe the claim.** We are not building a depression detector; we are building a **priority flag that must beat a questionnaire-only baseline**. The strongest perinatal study under leakage control is null; the best-powered positive one is mostly *text*. Design so a null is still publishable.
- **Lead with timing, not timbre.** Rate, pause structure, voicing ratio, and F0 *variability* replicate; mean F0 is null and jitter/shimmer/HNR are mic-limited. If the top features are perturbation measures on phone audio, we have built a room detector.
- **Collect the confound battery as first-class data** — sleep hours, awakenings, infant age, feeding, weeks postpartum, parity, device, room, language mix — then fit a **competing "tired mother" model** and report whether PPD adds anything over it.
- **Freeze the recording protocol now.** One device per site, quiet room, fan off, 20–30 cm, 48 kHz WAV, no AGC, three tasks, ~4 min, >80 s voiced per condition.
- **Use speaker-grouped CV + permutation controls + a domain classifier from day one**, and report the domain AUC next to the depression AUC. These three checks separate replicating papers from non-replicating ones.
- **Make the acoustic branch carry the vernacular.** ASR WER is 39–72% (Hindi) and 54–98% (Kannada) on real Indian clinical speech; transcription-dependent designs systematically fail lower-income, lower-English-proficiency mothers.
- **Budget for licences.** openSMILE is research-only; a shipped product using eGeMAPS/ComParE features needs an audEERING licence. Build production on librosa (ISC) + parselmouth (GPL-3.0) + torchaudio (BSD) + Whisper (MIT); use openSMILE only for benchmark comparability.
- **Expect n to bind.** Stage 1 at n≈100, stage 2 at n≈200, stage 3 at n≈500 multi-site. Do not fine-tune a 1.5 B encoder on 64 women — you will get AUC 0.95 and a model that learned the hospital.
- **Minimum viable audio pipeline** (week 1, not month 3): (1) 3-task 4-minute protocol with metadata capture; (2) QC gate on duration, SNR, clipping, VAD ratio, logging every rejection; (3) ~120 features (eGeMAPS-88 or licence-free equivalent + ~10 VAD timing + ~10 Praat voice-quality), one parquet per participant with config hash; (4) L2 logistic regression, nested 5-fold GroupKFold, reporting AUROC + CI + sensitivity at 80% specificity + Brier; (5) three baselines in the same notebook — age/parity/sleep, permutation control, domain classifier — published side by side; (6) only then add frozen Whisper/XLS-R embeddings and compare at equal n.
- **Write down the negative results.** A well-run null in an Indian postpartum cohort — documented protocol, confound battery, leakage-controlled analysis — is worth more to the field than another single-site AUC of 0.87.

---

### Primary sources

Cummins et al. 2015, doi:10.1016/j.specom.2015.03.004 · Low et al. 2011, PMID 21075715 · Low, Bentley & Ghosh 2020, PMID 32128436 · Maran et al. 2025, PMID 41124683 · Lu et al. 2025, doi:10.1186/s12888-025-07628-z · Cantor-Cutiva et al. 2026, PMID 42038195 · Martínez-Nicolás et al. 2025, PMID 41459266 · Lin et al. 2026, doi:10.1038/s41467-026-74122-9 · Wiley et al. 2026, PMID 43038548 · Griffin et al. 2026, PMID 42539323 · Ooba et al. 2025, PMID 39920468 · Han et al. 2026, doi:10.3389/fpubh.2026.1906621 · Mazur et al. 2025, PMID 39805690 · Thoret et al. 2024, PMID 38315733 · Gosztolya et al. 2024, doi:10.21437/Interspeech.2024-995 · Bailey & Plumbley 2021, arXiv:2010.15120 · DravidianLangTech 2026, ACL 2026.dravidianlangtech-1.13 · ASR clinical audit 2025, arXiv:2512.10967 · Vistaar/IndicWhisper 2023, doi:10.21437/Interspeech.2023-2589
