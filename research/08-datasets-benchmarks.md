# 08 — Datasets and benchmarks for multimodal PPD screening

**Scope.** What data exists for depression/PPD with audio, video, text or clinical signal; what a student team in Bangalore can actually obtain; what may legitimately be claimed from borrowed corpora; and a phased collection plan. December 2026.

**Bottom line.** No public dataset contains multimodal PPD data with clinical labels. **None of the accessible corpora is perinatal**: several carry only self-report labels (AViD, EATD), others release features rather than raw media (TILES, SWELL-KW), and the best clinical ones (DAIC-WOZ, E-DAIC, Androids, MODMA, PDCH) are domain-general. The realistic 12-month asset is a **single-site, audio-first cohort of ~120 mothers with EPDS at 6–8 weeks plus a MINI-confirmed subsample**, pretrained on DAIC-WOZ/E-DAIC and Androids, and never described as validated PPD detection.

*Legend: A = audio, V = video, T = text; PT = patients, HC = healthy controls.*

---

## 1. Catalogue

| Dataset | Modalities | n | Language | Labels | Access | PPD-relevant? | Notes |
|---|---|---|---|---|---|---|---|
| **DAIC-WOZ** (2014) | A, V, T | 189 sessions / 193 people, ~46 h | English | PHQ-8 score + binary | EULA, academic e-mail, free, non-profit | Pretraining only | Participant-side audio only |
| **E-DAIC** (2019) | A, V, T + openSMILE/OpenFace | 275 split (163/56/56); 219 dirs, ~73 h | English | PHQ-8, PCL-C | Same portal | Pretraining + transfer test | Includes AI-driven interviews |
| **AVEC 2013/14 (AViD)** | A, V | 340 clips / 292 subjects | German | BDI-II, affect | Registration at `avec2013-db.sspnet.eu` | Marginal | Site dead since ~2022 |
| **Androids** (2023) | A | 118 speakers (≈60 PT / ≈55 HC), ~9 h | Italian | **Psychiatrist diagnosis** | Free download, academic terms | Best public clinical speech corpus | 3.69 GB; read + interview |
| **MODMA** (2022) | A, EEG | 52 audio (23 MDD / 29 HC) | Mandarin | DSM, PHQ-9, MINI | Free: institutional e-mail, EULA | Good pretraining | No video |
| **EATD-Corpus** (2022) | A, T | 162 students | Mandarin | SDS self-report | GitHub | Weak | Self-report only |
| **PDCH** (2025) | A, T | 100 consultations / 73 patients, 49.8 h | Mandarin | **HAMD-17 item-level** | Signed licence, ScienceDB, 5.3 GB | Good label quality | Real consultations |
| **TILES-2018** (2020) | Physio, **audio features only** | 212 workers, 10 weeks | English | EMA anxiety/stress | Signed DUA, ~305 GB | Weak | Raw audio withheld |
| **CMU-MOSI / MOSEI** | A, V, T | 2,199 / 93; 22,856 / ~250 | English | Sentiment, emotion | Licence via CMU SDK | No | Affect pretraining only |
| **DREAMER** (2018) | EEG, ECG | 23 | — | Valence/arousal | Zenodo request | No | — |
| **K-EmoCon** (2020) | A, V, EEG, EDA | 32 | Korean | Continuous affect | Open | No | Conversation dynamics |
| **SWELL-KW** (2014) | Facial **features**, ECG/EDA | 25 | Dutch | Induced stress | Free (DANS) | No | No raw video |
| **CLPsych 2015** | T | 1,711 users | English | Self-reported | **Retired June 2026** | No | Not distributable |
| **RSDD** | T | 9,210 / 107,274 users | English | Self-reported | Georgetown request | No | User-level |
| **eRisk 2017–26** | T | Varies | English | Self-reported, temporal | E-mail agreement | No | Best-designed protocol |

**Not obtainable — do not plan around:** AViD (dead portal), Pittsburgh, MEDIC, CMDC [UNVERIFIED], and every "PPDD/UCI" citation in the literature. Several 2024–26 papers describe a "UCI postpartum depression dataset" of 1,550 texts and 195 audio files, but **no such record could be located in the UCI repository** (Dec 2026); the papers cite each other circularly.

**AVEC lineage:** 2013/14 = AViD; 2016 = DAIC-WOZ; 2017 = DAIC-WOZ + human-human; 2018 = bipolar, not depression; 2019 = E-DAIC. Only the DAIC-WOZ/E-DAIC branch is obtainable.

**Obtainable by an Indian student team, in practice:** DAIC-WOZ, E-DAIC (any academic e-mail), Androids, MODMA (institutional e-mail) and EATD — all free, days-to-weeks. PDCH needs a signed licence; TILES, CMU-MOSEI, DREAMER, RSDD and eRisk need institutional sign-off and are slower. CLPsych is gone.

**Two judgements the table cannot carry.** Published baselines are weak — AVEC 2019 fusion reaches **CCC 0.336 dev / 0.111 test** — so re-run baselines on your own splits rather than quoting papers. And Androids, the only public corpus with psychiatrist diagnosis, supports a *clinically confirmed* claim in a language you do not speak, which forces honest cross-lingual reporting.

---

## 2. Indian resources

**There is no Indian PPD audio/video/text dataset.** This is the central fact of the project.

| Resource | What it has | Access | Usable for |
|---|---|---|---|
| **NFHS-5 / NFHS-6** (2019–21; 2023–24) | Maternal health, ANC, IPV, wealth; **no mental-health module** | Unit data via DHS/IIPS registration; NFHS-6 unit release **[UNVERIFIED]** | Covariates and priors only |
| **NMHS 2015–16** | 39,532 adults, 12 states, MINI | Reports; microdata not openly released **[UNVERIFIED]** | Prevalence context |
| **HMIS** | Monthly ANC/delivery counts, district | Free | Sampling frames |
| **AI4Bharat** (Kathbath 1,684 h/12 langs, Shrutilipi, IndicSUPERB) | Labelled Indian-language speech | Open, CC0-style | ASR fine-tuning — not labels |
| **MAASTHI** (IIPH Bangalore) | 1,557 women; EPDS in **Kannada** | **CC0 on OSF** (doi:10.17605/OSF.IO/BV8F6) | Only openly licensed Indian perinatal EPDS data |
| **BCHADS / PRAMM** (NIMHANS + Liverpool) | 909 women, Bangalore 2014–16, EPDS at 12/24 mo | Restricted; `first.steps@liverpool.ac.uk` | Best Indian cohort to partner with |
| **MaatHRI / PMHS** (NIMHANS + Tanda) | PHQ-9/EPDS validation, cohort, NCT05485701 | Collaboration only | Obvious local collaborator |
| **Indic-Bengali depressive speech** (IIT KGP) | 58 subjects, **DSM-5 F32.1 diagnosed** | Not public; request + local ethics | Best Indian clinical speech asset |
| **EmoInHindi** (2022) | 1,814 Hindi counselling dialogues | Open | Counselling-language pretraining |

**CoWIN-era maternal registries** carry vaccination and delivery records, not mental-health items, and CoWIN is open only to registered ASPs — not a research data source. **ICMR** publishes no reusable maternal-mental-health dataset; its funded cohorts (MAASTHI, BCHADS) are the route in, via collaboration.

**Reading the rest:** NFHS is not a mental-health survey — India's own NITI/ICRIER review states that NFHS cannot carry sensitive mental-health items, so anyone citing "NFHS-5 depression prevalence" is citing something that does not exist. Conversely **MAASTHI is a genuine find**: Kannada EPDS, real scores, CC0. It cannot train an audio model, but it supplies a defensible local prior and a clinical-only baseline your model must beat.

---

## 3. Social-media PPD corpora, and why they cannot carry the claim

Available, in descending order of usefulness:

- **PPD-NER corpus** (tirilab, 2018): 10,548 BabyCenter threads, term annotations, MIT licence. No diagnosis labels.
- **Reddit PPD pilot** (Trifan & Oliveira 2021): 491 PPD posts, 991 controls from r/beyondthebump. Label = "posted in a PPD forum".
- **Pregnancy + mental-health Reddit corpus** (JAMIA Open 2023): 290k posts on OSF, labels **classifier-generated**, i.e. pseudo-labels.
- **Zenodo multi-class tweet set** (2024): a "postpartum" class, "lexicon-verified by psychiatrists" — provenance is a master's thesis. Unusable.

**Validity problems, in order of severity.** (1) The label is *forum membership* or *self-disclosure*, not EPDS or diagnosis — a woman in r/Postpartum_Depression may be anxious, grieving, or a partner. (2) Self-selection: younger, English-speaking, US-skewed; Bangalore mothers absent. (3) Platform artefacts: models learn subreddit dialect and topic, not psychopathology — the classic failure where a classifier "detects depression" by detecting *pregnancy*. (4) **No public PPD social corpus has clinician labels.** Not one. (5) Ethics: posts were not given for research, re-identification risk is real, and CLPsych's June 2026 retirement signals the field's direction. Use Reddit for *topic discovery*, never for accuracy numbers.

---

## 4. The borrowed-dataset strategy

**What is legitimate.** Three separable claims that must never be merged:

1. **Method validity** — "our pipeline recovers severity on DAIC-WOZ/E-DAIC at parity with published baselines." Supportable.
2. **Transportability** — "we quantify degradation across corpora, languages and instruments." Supportable, publishable, and skipped by most papers — a real contribution.
3. **Clinical validity for PPD** — requires local prospective data with EPDS and interview confirmation. **Not supportable from any public corpus.**

**What is not.** "Our model detects postpartum depression" trained on DAIC-WOZ. "AUC 0.91 for PPD" from a US interview corpus. "Validated in Indian mothers."

**The evidence is now direct.** A pre-registered study (Wiley et al., arXiv:2505.06412, v3 2026) recorded 446 voice sessions from 390 pregnant US participants at 22 weeks: **within-cohort AUC 0.494** (95% CI 0.431–0.560) — chance. A prenatal-trained model applied to DAIC-WOZ and E-DAIC scored **0.505 and 0.478**. Critically, a general-population model scored **0.510 against PHQ-8** but **0.645 against a modified EPDS** *in the same women* (difference 0.135, CI 0.019–0.248).

**Transfer depends on the outcome instrument.** PHQ-8 and EPDS are not interchangeable, and a model can look better because the target scale is easier. Any borrowed-data paper must state which instrument it predicts.

**Framing to adopt:** *"Domain-general pretraining on publicly available clinical depression corpora; PPD-specific adaptation and validation deferred to a prospective Bangalore cohort."* Put that sentence in the abstract, the limitations, and the slide where the AUC appears.

---

## 5. Synthetic data

**Tabular.** Methods: SDV `GaussianCopula`/`CTGAN`/`TVAE`, CART-based `synthpop`, DP synthesizers (DP-CTGAN, Private-PGM, AIM). Preserved: marginals, ranges, some pairwise correlations, format, volume. Destroyed: tails, rare-class boundaries, higher-order conditional structure, measurement error.

Evidence is unflattering. A nine-dataset benchmark (arXiv:2310.16981) reports AUROC **0.866 real vs 0.797 CTGAN, 0.792 TVAE, 0.622 Bayesian network** — and *model rankings* collapse (Spearman 1.0 → ~0.52) as do *feature rankings* (1.0 → 0.63–0.68). A dedicated DMLR study concludes "there is not enough evidence to claim that synthetic tabular data is useful for ML training" (2023).

**Verdict:** synthetic tabular data is for *pipeline development, unit tests, demo files and de-identified mock sharing* — not performance claims, not class balancing, never a test set. A model evaluated on synthetic data has been evaluated on its own assumptions.

**Audio.** TTS (IndicTTS, XTTS) is legitimate for Kannada ASR data, **role-completing a missing interviewer channel** (as DiaWhisper-DPO did with DAIC-WOZ, disclosed), and robustness to device/channel. It is *not* legitimate to synthesise "depressed" speech from healthy TTS voices: depression cues are precisely prosodic (F0 range, rate, pauses, voice quality), so a TTS voice encodes the designer's hypothesis, not a patient's physiology.

**Video.** Face reenactment (SadTalker, LivePortrait) is acceptable for nuisance augmentation — pose, lighting, camera — and unacceptable for manufacturing affective expression.

**Text.** LLM transcripts are legitimate for robustness testing and prompt development; illegitimate as validation data. LLM text is statistically distinguishable (too fluent, narrow lexical variance), so models learn the generator. Never send real transcripts to a hosted API without a DPA.

---

## 6. Phased plan from zero

| Phase | Months | Data | n | Can prove | Cannot prove |
|---|---|---|---|---|---|
| **0. Pretrain** | 0–3 | DAIC-WOZ, E-DAIC, Androids, MODMA, EATD, PDCH | 464 sessions + 118 + 52 + 162 + 100 | Pipeline parity; cross-corpus degradation measurable | Anything about PPD |
| **1. Feasibility** | 3–6 | 5-min audio at one clinic; EPDS + PHQ-9 | 20–30 | Consent rate, completion, SNR, storage cost | Accuracy (CI too wide) |
| **2. Pilot** | 6–12 | Audio + optional 60-s video; EPDS at 6–8 wk; MINI on subsample | **100–150** (~120) | Whether local signal exists; calibration; Kannada instrument behaviour | Subgroup claims; deployment; external validity |
| **3. Validation** | 12–24 | 2–3 sites, held-out site | 300–500 | Transportability, calibration across sites | Population-wide deployment |

**Sizing arithmetic.** At 15–20% prevalence, n=120 yields **~18–24 cases**. A 95% CI around AUC 0.75 with 20 events is roughly **±0.15** — enough to say "not obviously chance", not enough to say "0.78". Stable AUC estimation wants ≥100 events, i.e. ~500–600 participants: a Phase-3 number.

---

## 7. Collection logistics

**Record (10–12 min).** (1) 60-s sustained /a/; (2) counting 1–20; (3) standardised picture description, 2 min; (4) **free recall of the birth experience, 2–3 min** — highest-yield task, elicits spontaneous affect; (5) optional 60-s frontal neutral-face video; (6) EPDS in the participant's language, interviewer-administered, plus PHQ-9; (7) MINI on a 30-person subsample, blinded to model output.

**Store.** Audio: WAV PCM 16-bit, 16 kHz mono for modelling, 48 kHz master if available. Video: MP4 H.264, 720p, 30 fps, fixed exposure. Transcripts: JSON with word timestamps plus a corrected copy.

**Size per patient.** 16 kHz/16-bit mono = 115 MB/h → 10 min ≈ **19 MB**. 720p at 2 Mbps ≈ 900 MB/h → 1 min ≈ **15 MB**; a 30-min video interview ≈ **0.5–1 GB**. Per patient with audio + 1 min video + transcripts: **~40 MB**; full video interview: **~1 GB**. Phase 2 at n=120 is **5–15 GB audio-first, ≤120 GB with full video**.

**Metadata schema** (one row per session): `participant_id, site, session_date, postpartum_week, language, age, parity, gestation_at_birth, delivery_mode, education, EPDS_1..10, EPDS_total, PHQ9_total, MINI_diagnosis, device, sample_rate, room_type, snr_db, speech_fraction, duration_s, annotator_id, consent_version`.

**QC.** Automated: duration ±20%, sample rate/channels, clipping, SNR ≥ 15 dB, VAD speech fraction ≥ 40%, duplicate hash, language ID. Human: 10% of transcripts double-corrected (report κ), 10% of EPDS re-administered by a second RA (ICC), PII scan of every transcript.

**Annotation.** EPDS is self-report — do not annotate it. Annotate task boundaries, transcripts (10% double), MINI diagnosis (one blinded psychiatrist, 20% double-coded), and an **adverse-event flag on EPDS item 10 (self-harm)** with a written escalation SOP and a named on-call clinician. Item 10 is not optional and not retrospective.

---

## 8. Benchmarking plan

**Report on:** DAIC-WOZ dev, E-DAIC test (frozen), Androids read + interview (subject-wise 5-fold), MODMA audio, EATD, PDCH if granted. Phase-2 local data appears as a *separate* column, never merged.

**Metrics.** Primary: **CCC and RMSE** for severity (AVEC convention). Secondary: AUC at PHQ-8 ≥ 10 with bootstrap CI; **sensitivity at fixed 80% specificity** (screening framing); calibration slope/intercept and Brier score. Mean ± sd over ≥5 subject-wise seeds, plus majority-class and label-shuffle baselines.

**Anti-cherry-picking rules.** Pre-register primary metric, split and threshold. Keep one corpus (PDCH or Androids-interview) untouched until the final table, and report it regardless. Split **by subject, never by segment** — segment splits leak speaker identity and inflate AUC 10–20 points, a failure TRI-DEP explicitly names. Report every corpus *attempted*, including licence denials. Never tune on test, report best-of-N seeds, or compare to a paper using a different split without saying so.

---

## Implications for our project

- **No public PPD multimodal dataset exists.** Budget zero time searching; budget all of it collecting.
- **Get DAIC-WOZ + E-DAIC now** (EULA, academic e-mail, free, days not months) and **Androids** (instant, clinically diagnosed). These anchor every pretraining and transfer claim.
- **Apply for MODMA and PDCH this week** — free or cheap, days-to-weeks, and PDCH's HAMD-17 items enable symptom-level work totals cannot.
- **Do not cite 'NFHS-5 depression prevalence.'** NFHS has no mental-health module. Use MAASTHI and the Indian EPDS validation literature.
- **Pull MAASTHI's CC0 EPDS data** (OSF, doi:10.17605/OSF.IO/BV8F6) as the local prior and the baseline your multimodal model must beat.
- **Approach NIMHANS (PRAMM/BCHADS, MaatHRI) before recruiting.** Attaching to a cohort with consent infrastructure and EPDS history beats any model improvement — the difference between a 12-month dataset and a 3-year one.
- **Adopt the three-claim ladder** and never let a DAIC-WOZ number appear beside "postpartum" without the qualifier.
- **Synthetic data is for code, not claims** — pipeline tests and demo files only. **Cap video at 60 s in Phase 2** — ~1 GB per full interview, extra ethics surface, weakest modality.
- **Single most realistic defensible dataset in 12 months:** a single-site, audio-first, ~120-mother prospective cohort at 6–8 weeks postpartum, EPDS-primary with a MINI-confirmed subsample of 30, under NIMHANS or St John's ethics, pretrained on DAIC-WOZ/Androids, reported as *"feasibility and internal validity of a PPD-adapted multimodal screener in urban Karnataka"* — a feasibility paper, not a validated product.

---

## References

1. Gratch J, et al. The Distress Analysis Interview Corpus of human and computer interviews. LREC 2014:3123–3128. https://dcapswoz.ict.usc.edu/
2. Ringeval F, et al. AVEC 2019. doi:10.1145/3347320.3357688. E-DAIC manual: https://dcapswoz.ict.usc.edu/wwwedaic/E-DAIC%20Manual.pdf
3. Valstar M, et al. AVEC 2013 / 2014. doi:10.1145/2661806.2661807
4. Tao F, Esposito A, Vinciarelli A. The Androids Corpus. Interspeech 2023. https://github.com/androidscorpus/data
5. Cai H, et al. MODMA. *Sci Data* 2022. doi:10.1038/s41597-022-01211-x
6. EATD-Corpus. https://github.com/speechandlanguageprocessing/ICASSP2022-Depression
7. PDCH. *Sci Data* 2025. doi:10.1038/s41597-025-05817-9; data doi:10.57760/sciencedb.27818
8. Mundnich K, et al. TILES-2018. *Sci Data* 2020. doi:10.1038/s41597-020-00655-3
9. Zadeh A, et al. CMU-MOSEI. ACL 2018. https://multicomp.cs.cmu.edu/resources/cmu-mosei-dataset
10. Katsigiannis S, Ramzan N. DREAMER. *IEEE JBHI* 2018. doi:10.1109/JBHI.2017.2688239
11. Park CY, et al. K-EmoCon. *Sci Data* 2020. doi:10.1038/s41597-020-00630-y
12. Koldijk S, et al. SWELL-KW. ICMI 2014. https://cs.ru.nl/~skoldijk/SWELL-KW/Dataset.html
13. Coppersmith G, et al. CLPsych 2015. https://www.cs.jhu.edu/~mdredze/clpsych-2015-shared-task-evaluation/ (retired June 2026)
14. Yates A, et al. RSDD. https://ir.cs.georgetown.edu/resources/rsdd.html
15. Losada D, Crestani F. eRisk. https://erisk.irlab.org/
16. Trifan A, Oliveira JL. *J Integr Bioinform* 2021. doi:10.1515/jib-2020-0051
17. Dhankar A, Katz A. *JAMIA Open* 2023. doi:10.1093/jamiaopen/ooad094
18. Chowdhuri S, et al. PPD-NER corpus. AMIA Summits 2019. https://github.com/tirilab/ppd-named-entity-dataset
19. Wiley RL, et al. arXiv:2505.06412 (v3, 2026)
20. arXiv:2310.16981 (2023) — data-centric benchmark for synthetic tabular data
21. arXiv:2306.15636 (2023) — on the usefulness of synthetic tabular data
22. NFHS-5, India 2019–21. https://rchiips.org/nfhs/
23. NITI Aayog / ICRIER. Health surveys in India: review and recommendations. 2020. https://www.niti.gov.in/
24. MAASTHI EPDS dataset. doi:10.17605/OSF.IO/BV8F6
25. BCHADS / PRAMM. doi:10.3389/frcha.2023.1124883
26. MaatHRI protocol. PMC8498097; NCT05485701
27. Maji B, et al. Cross-lingual depression detection. Interspeech 2024
28. AI4Bharat IndicSUPERB / Kathbath. https://ai4bharat.iitm.ac.in/datasets/
29. HMIS. https://hmis.mohfw.gov.in/
30. TRI-DEP: trimodal depression detection. arXiv:2510.14922 (2025)
31. DiaWhisper-DPO: role-attributed transcription of clinical interviews. arXiv:2609.16661 (2026)
