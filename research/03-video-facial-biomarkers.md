# 03 — Video and facial biomarkers: does the face add signal?

**Scope.** Whether camera/video analysis — facial action units, head pose, gaze, dyadic interaction dynamics — adds predictive signal to a multimodal PPD screener for a small Bangalore team. December 2026.

**Bottom line.** Facial behaviour carries a *real but small and fragile* depression signal, almost all of it from n<100 lab samples, and it does not survive cross-corpus transfer. The strongest published PPD result (AUC 0.89, n=275) **collected video and deliberately did not use it**, and its ablation shows text alone matches fusion. Video should **not** be in v1 — at most an optional, on-device, feature-only channel gated on a pre-registered ≥500-participant ablation, and even then the higher-value target is the **mother–infant interaction**, not the mother's solo smile.

---

## 1. What the evidence actually shows

The literature is larger than its evidence. Mao, Wu & Chen (2023) screened 544 studies and included **264** on automated depression detection from speech, text and face — but the modal facial study is 20–60 people, single-site, in-domain, reporting accuracy on a thresholded label (`npj Ment Health Res` 2:20, https://doi.org/10.1038/s44184-023-00040-z, PMID 38609509). There is no facial equivalent of the Levis 2020 EPDS IPD meta-analysis.

| Study | Population | n | Features | Model | Result | Limitation |
|---|---|---|---|---|---|---|
| Cohn 2009 | US MDD, trial sample | 57 | FACS AU14, prosody | Logistic reg. | AU14 **88%** manual, 79% auto | 19% non-White |
| Girard 2014 | MDD pre/post treatment | 33 (19 responders) | AU12/14/15, head motion | Within-subject | AU12 19.1%→**39.2%** on remission | No healthy controls |
| Alghowinem 2013 | BlackDog | 60 | Head pose | SVM | **71.2%** | Posed, one culture |
| AVEC 2014 | German webcam, BDI-II | 84 (300 rec.) | LBP-TOP, AU, gaze, head | SVM | Dev RMSE 9.26, test **10.86** | Test error ≈ outcome SD |
| Cross-corpus 2025 | AVEC/Pitt/BlackDog | — | Transferred | — | Accuracy **0.60–0.68** | Generalisation fails (arXiv:2505.23427) |
| Cowan 2022 | Serious mental illness | multi | Blunted affect | Review | **d=1.06** vs depression | Blunted affect ≠ depression |
| Griffin 2026 | US peri/postpartum | 275 | Audio+text, **no video** | Whisper+DeBERTa+HuBERT | AUC **.886–.890**; text .860; fused .844 | Video captured, unused |

Cohn's 88% is the number everyone cites: 57 people, one site, one AU, never reproduced out-of-sample. Girard's remission contrast is the most mechanistically convincing facial result in the field — expression genuinely returns when depression lifts — but it is a within-person severity correlate, not a screener. AVEC 2014 is the honest benchmark: RMSE 10.86 against an outcome SD near 10 is close to predicting the mean.

**The PPD result that matters most did not use faces.** Griffin et al. (2026) took a single open-ended smartphone **video** response from 275 pregnant/postpartum US women against EPDS and built on transcript + prosody only: AUC 0.886–0.890, MAE 3.42, 84.4%/76.9% sensitivity/specificity at EPDS≥10 (`Women's Health Rep` 7, https://doi.org/10.1177/26884844261465152, PMID 42539323). Their ablation is this memo's argument: **linguistic-only R=.677 / AUC .860**, acoustic-only .378/.717, **combined .635/.844**. Text dominates, audio made it slightly worse, and visual features are listed as future work. They had the pixels and chose not to use them.

**Effect-size floor.** Reduced positive expressivity is the best-synthesised finding: Bylsma 2008 (in Davies 2016, PMID 26915928) gives **d=0.53 positive, d=0.25 negative** in MDD — a moderate lab-reactivity effect, not enough for a screening claim from a 30-second clip.

---

## 2. What replicates, what doesn't, and why "emotion recognition" is the wrong frame

**Replicates weakly.** Reduced smiling (AU12) during positive elicitation and its recovery with treatment (Cohn 2009; Girard 2014) — direction consistent, magnitude not. Reduced head movement and velocity (Girard 2014; Alghowinem 2013), confounded by psychomotor retardation, present in only a subset of episodes.

**Doesn't replicate.** Blink rate is **not** elevated in depression (PMID 8887987), is elevated in seasonal affective disorder, and is *reduced* in imminent suicide risk — bidirectional, therefore useless. Eye contact: Waxer (1977) found no frequency difference but ~25% *longer* duration, the opposite of the folk claim. No single AU is consistently best: Cohn's winner was AU14, Girard's AU12.

**Why categorical emotion is a trap.** Barrett, Adolphs, Marsella, Martinez & Pollak (2019, `Psychol Sci Public Interest` 20(1), https://doi.org/10.1177/1529100619832930) review the evidence that specific facial configurations signal specific emotions and conclude they do not, within or across cultures. Vendor "emotion" outputs are trained on posed Western label sets and applied to a Kannada speaker in a clinic. Two further problems:
- **Display rules.** A polite social smile is expected in a South Asian interview and is not an affect signal; sustained direct eye contact with a stranger can read as immodest, and gaze aversion as respect. A model fit on US webcam data misreads both.
- **"Not smiling = depression."** Postpartum women are sleep-deprived, often breastfeeding or in pain, often managing an infant mid-recording. A flat face at 3 pm is a fatigue measurement; "low AU12" fires hardest on the most exhausted, not the most depressed.

**Use instead:** AU *intensity dynamics* — onset/offset slope, bout duration, variability, lag-1 autocorrelation, reactivity to a specific elicitor — relative to the person's own baseline, never as a category label.

---

## 3. PPD-specific and mother–infant video work

**Solo maternal face: essentially nothing at diagnostic quality.** We found no public PPD video corpus and no peer-reviewed PPD classifier built on maternal facial affect with a clinical reference standard. `[UNVERIFIED — absence of evidence after PubMed/arXiv/ACM DL search, not proof of absence]`

**Dyadic interaction: replicated, but manually coded.**
- Field 1990 (`Dev Psychol` 26(1):7–14): 48 dyads at 3 months; depressed dyads matched negative states more and positive less; synchrony only a trend. Cohn, Campbell, Matias & Hopkins 1990 (`Dev Psychol` 26(1):15–23): 24 depressed vs 22 control dyads at 2 months; fewer matched positive expressions.
- Bind 2021 (`BJPsych Open`, PRAM-D): 131 pregnant women, CARE-Index at 8 weeks / 12 months. Lowest synchrony category **62% vs 37% at 8 weeks (p=.041)**, 48% vs 14% at 12 months (p=.003). **Postnatal depression itself did not predict** — antenatal depression and cumulative exposure did. Mavrogiorgou 2022 (`Psychiatry Res` 311:114506): 25 hospitalised PPD dyads; mothers more inactive, less positive, more rejecting. Granat 2017: N=100, 9 months; gaze synchrony lowest for depressed mothers, F(2,92)=3.62, **η²=.07** — small.

**Automation is early but real.** Hammal, Cohn & Messinger 2015 (`IEEE TAFFC` 6(4):361–370, PMID 26640622): 42 four-month dyads through Still-Face; automatic head angular motion separates Play, Still-Face and Reunion — proof the *paradigm* is machine-readable. Ahn 2023 (`Infancy` 28(5):910–929): automated Duchenne smiling, mother smiling-episode ηp²=.81. MIAMI (Chen 2020): 43 infants, 129 videos, **116K BabyFACS-annotated frames**, κ=0.85. "Behind the Smile" (arXiv:2408.01434): 94 mother–infant free-play videos; temporal *smile dynamics*, not smile rate, correlate with maternal self-report. Trinhammer 2026 (`Dev Sci`, https://doi.org/10.1111/desc.70156) benchmarks open-source tools on infant affect — read it first, since adult-trained models degrade on infant morphology.

**Verdict.** Dyadic features beat solo facial affect wherever the two are compared, because they encode *contingency* (does mother respond within 1–3 s?) rather than static expression. But every such result is manual coding on 25–130 dyads; automating it is a research project, not a v1 feature.

---

## 4. Tooling

| Tool | Output | Accuracy | License | Compute | Real-time |
|---|---|---|---|---|---|
| **MediaPipe Face Landmarker** | 478 landmarks, 52 blendshapes, transform matrix | No published AU F1; **not FACS-calibrated** | Apache-2.0 | Very light | Yes, mobile |
| **OpenFace 3.0** (Hu 2025, arXiv:2506.02891, IEEE FG) | 68/98 landmarks, AUs, gaze, pose | AU F1 **60 (DISFA) / 62 (BP4D)** | **CMU non-commercial** | 29.4M params, **38 ms/frame CPU** | Yes, CPU |
| **OpenFace 2.2** | 68 landmarks, 17–18 AUs, gaze | AU F1 0.33–0.42 in-the-wild | **Non-commercial** | CPU | Yes |
| **Py-Feat** | Landmarks, AUs, emotions, gaze | Bundled models, not clinically validated | MIT (+ third-party) | 49.3M params, 82 ms/frame | Near-real-time |
| **DeepFace** | Identity, age/gender/emotion/race | 7-class emotion, **no AUs** | MIT (weights vary) | GPU preferred | No |
| **InsightFace** | Detection, recognition, 106 landmarks | Strong ID, **no AU or affect** | Code MIT, **weights non-commercial** | GPU preferred | Yes |

OpenFace 3.0 is the only tool giving FACS-validated AU intensities plus pose and gaze at usable CPU speed — and it is **non-commercial**, blocking a product but not a student prototype. MediaPipe runs in real time on mid-range Android under Apache-2.0, but its blendshapes are a different coordinate system; a MediaPipe AU12 is not comparable to a literature AU12 without recalibration. Never use DeepFace/InsightFace "emotion" labels here.

**Realism check.** Even the best tool scores **F1 ≈ 0.60** on lab corpora and OpenFace drops to **0.33–0.42** in the wild. Glasses alone cost ~0.10 macro-F1 and ~0.18 on AU6 (FAccT 2022, https://doi.org/10.1145/3531146.3533159); kajal, eyeliner and spectacles sit directly on AU5/6/7.

---

## 5. Signal-processing pipeline

1. **QC gate.** 720p+, ≥24 fps, inter-pupil distance ≥120 px, yaw/pitch <20°, no blur, no beauty filter. Reject and re-prompt; never impute.
2. **Track and extract.** Detection → landmark stabilisation → similarity alignment; then AU intensities, head pose (3 rotation + 3 translation), gaze, blink, 3D landmark deltas. Interpolate gaps ≤5 frames, discard longer.
3. **Normalise.** Person-specific z-score against a neutral 5-s baseline *within the same recording*, then robust cohort scaling. Highest-yield step: removes face shape, baseline expressivity, most camera effects.
4. **Aggregate.** 3–5 s windows at 50% overlap, dropping >20% low-confidence frames: mean, SD, min/max, IQR, skew; plus onset/offset slope, peak duration, bout count, transition entropy, lag-1 autocorrelation, AU6×AU12 co-occurrence.
5. **Model.** ElasticNet or gradient-boosted trees on 150–300 features; **subject-level nested CV**; isotonic calibration; report AUC, ΔAUC, net benefit. Never train an end-to-end CNN at n<2,000 — variance swamps signal and interpretability dies.

---

## 6. Confounders and recording protocol

| Confounder | Effect | Mitigation |
|---|---|---|
| **Beauty filter** (default ON in most Android cameras) | Smooths skin, widens eyes, lifts mouth corners | Detect pipeline fingerprint; instruct off; reject |
| **Angle / distance / lighting** | Elevation shifts AU12/AU4; backlight crushes intensity; side light fakes AU4 | Fixed stand, eye level, 50–70 cm, diffuse frontal light, reject luma <40% |
| **Makeup, glasses, dupatta, headscarf** | Alter apparent eye aperture; occlude AU1/2/4/6/7 | Record as covariates; occlusion mask; never ask removal |
| **Infant present or held** | Occludes lower face; changes posture and smiling | Separate solo vs dyad segments; never mix |
| **Fatigue, pain, SSRIs** | Flatten expression; SSRIs blunt affect | Record sleep hours, pain, medication; covary |

**Protocol.** One landscape 60–90 s talking-head clip (fixed prompt: "describe the last 24 hours"), optional 3-min free-play with infant, same device where possible, two takes, logging device/OS/lens/light/time/infant state. Two raters code 10% of clips for AU12/AU14 to estimate our own extraction error — without it the pipeline is uninterpretable.

---

## 7. Privacy and ethics

**DPDP Act 2023 + Rules 2025.** Consent-first: notice (s.5), free/specific/informed consent (s.6), purpose limitation, minimisation, erasure, breach intimation to the Board, penalties up to **₹250 crore** for security-safeguard failures. The Rules (G.S.R. 843(E), 13 Nov 2025) phase in, with **full data-fiduciary obligations from 13 May 2027** — before our likely deployment.

Two points that bite:
- **The research exemption does not cover us.** s.17(2)(b) exempts research/statistics only where data is *not used to take a decision specific to a Data Principal*. A risk score for this mother is exactly that decision.
- **Infant faces are children's data.** Verifiable parental consent is required for under-18s; a dyad recording means two data principals and two consent bases.

**Engineering consequences.** Features only, pixels deleted within 24 h, no raw upload, and **never claim anonymisation** — face+voice video is re-identifiable. Consent in the participant's language, framed as a screening aid with a named human to contact. **Escalation is mandatory**: ASHA/ANM referral and same-day contact for EPDS item 10. A shared phone is a disclosure risk, so offer a private-room protocol and immediate delete. False reassurance harms too: "the camera says you're fine" suppresses help-seeking at 23.5% prevalence (2026 meta, 62 studies / 21,262 women, PMID 41736649).

---

## 8. Does video help? A decision framework

**Pre-registered ablation.** M0 clinical/tabular → M1 +audio (prosody, rate, pauses) → M2 +text (transcript embeddings, symptom content) → M3 +video.

**M3 passes only if all four hold:**
1. ΔAUC(M3−M2) ≥ **0.03** absolute;
2. bootstrap 95% CI lower bound on ΔAUC > 0 (2,000 subject-level resamples);
3. calibration slope 0.8–1.2, no Brier worsening;
4. net benefit improves at the 10% threshold (decision-curve analysis).

**Sample size.** At 23.5% prevalence, n=500 gives ~118 cases; the Hanley–McNeil 95% CI on a single AUC near 0.85 is roughly **±0.05**, and on a paired ΔAUC ±0.02–0.03 once model-selection optimism is included. **n=500 can only detect ΔAUC ≥0.05** — a bar no facial study has cleared. Detecting 0.03 needs roughly **1,200–1,500** usable-video participants. Partner with a perinatal cohort, or label video exploratory.

---

## 9. Minimum viable video pipeline and data volume

**Cheapest defensible version (~2 weeks, one engineer).** MediaPipe Face Landmarker on-device, 30 fps, 60 s → 1,800 frames; store 52 blendshapes + pose + quality flags as float16 → **~0.6 MB/participant**; aggregate offline to ~200 features; ElasticNet, nested CV, calibrated. No GPU, no cloud video, no vendor licence.

**Volume arithmetic.** 500 participants × 90 s × 30 fps = **1.35M frames** → **~135 GB** raw at 720p JPEG, versus **~0.5 GB** as features. Labelled public data today: AVEC 2014 **84 subjects / 300 recordings**, DAIC-WOZ **189**, E-DAIC **275**, Pitt **~49**, BlackDog **60** — **no single public depression video corpus exceeds ~300 people**, while our audio+text comparator sits at n=275 with AUC 0.89.

---

## Implications for our project

- **Video is not in v1.** Ship EPDS + audio + text. The best PPD number in the literature (AUC .886–.890, n=275) uses zero visual features, and its own ablation shows text-only (.860) ≥ fused audio+text (.844). Adding a weak, expensive, privacy-loaded modality to a working system is negative expected value. Cohn's 88% does not rescue it: n=57, one AU, one site, and the same feature families collapse to 0.60–0.68 cross-corpus.
- **Treat video as a pre-registered v2 ablation, not a feature.** Freeze M0–M3, the ΔAUC≥0.03 gate and all four criteria *before* collecting data. A 0.03 gate needs ~1,200–1,500 participants with usable video; at n=500 we can only rule video *out*. Put that in the protocol, not the limitations section.
- **If we capture video, capture features, not pixels.** On-device MediaPipe, float16 blendshape series, frames deleted in 24 h — ~0.6 MB vs ~270 MB per participant, and far less DPDP exposure.
- **Never ship an "emotion" or "smile" label.** Barrett 2019 plus South Asian display rules make categorical affect outputs both wrong and culturally unsafe. Use AU dynamics against the person's own baseline, with occlusion and fatigue as covariates.
- **If video is pursued, pursue the dyad.** Mother–infant contingency replicates across Field 1990, Cohn 1990, Bind 2021 and Granat 2017, and automation is feasible (Hammal 2015; Ahn 2023; MIAMI). Solo maternal face is the weaker target — the opposite of the intuitive choice.
- **Build escalation before the model.** No ASHA/ANM referral and no same-day contact for EPDS item 10 makes this a liability rather than a product — and under DPDP s.17(2)(b) it is a decision about a Data Principal, so the research exemption does not apply.
- **Revisit in 12 months.** A public PPD video corpus with clinical labels, or a dyadic-contingency model validated against EPDS at n>300, would change the calculus. Until then, the face is a research question, not a feature.
