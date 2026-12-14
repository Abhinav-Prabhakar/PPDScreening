# Research Question Register

Every question the project must answer, who owns it, and its current status
after the first research pass. **Legend:** Open · In progress · Answered ·
Abandoned.

Answers below are summaries; the evidence is in `research/`.

---

## A. Clinical definition and labels

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| A1 | What is the target condition? | **Answered:** DSM-5-TR MDD with peripartum onset, confirmed by blinded interview. Broader "perinatal distress" is a secondary construct. | `research/01` |
| A2 | What postpartum window? | **Answered:** 6–12 weeks primary; 0–12 months secondary. State the window explicitly. | `research/01` |
| A3 | What is the reference standard? | **Answered:** MINI-Plus or SCID-5-RV, blinded, within 14 days. | `research/01`, `research/05` |
| A4 | How is severity defined? | **Open:** clinical judgement per labelling manual; workshop required. | `docs/surveys/04` |
| A5 | How to handle bipolar/psychosis? | **Answered:** screen lifetime mania and psychosis; exclude from primary analysis, keep in safety analysis. | `research/01` |
| A6 | What inter-rater reliability is acceptable? | **Open:** target κ ≥0.70 before main data collection. | `docs/surveys/04` |
| A7 | Is EPDS validated in Kannada? | **Answered:** yes, antenatally (Fernandes 2011, ≥13, sens 100%, spec 84.9%). Telugu is translated but not criterion-validated. | `research/01` |
| A8 | Which threshold? | **Answered:** Indian optima span 9–13. Use ≥13 for specificity and report ≥10/≥11 as sensitivity analyses; never one global threshold. | `research/01`, `research/05` |

## B. Epidemiology and recruitment

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| B1 | Prevalence of mild/moderate PPD at our sites? | **In progress:** pilot will measure; planning estimate 15–25%. | `research/11` |
| B2 | Where to recruit spectrum-wide? | **Answered:** BBMP UPHC immunisation clinic + private maternity OPD; NIMHANS for severe/supervision. | `research/11` |
| B3 | Consent rate for audio/video? | **Open:** pilot target ≥50% audio; video optional. | `research/11` |
| B4 | Loss to follow-up? | **Open:** pilot will measure at 6 weeks / 3 months. | `docs/CLINICAL_PROTOCOL.md` |
| B5 | Language mix and code-switching? | **Open:** pilot recordings. | `research/04` |

## C. Signal and modality value

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| C1 | Does audio add value beyond EPDS + clinical? | **Open:** this is the primary research question. The only leakage-controlled PPD speech study was null; design for that possibility. | `research/02`, `research/06` |
| C2 | Which acoustic features replicate? | **Answered:** timing, pause structure, speech rate, voicing ratio, F0 variability. Mean F0, jitter/shimmer are not reliable. | `research/02` |
| C3 | Does video add incremental value? | **Answered (for v1):** no evidence strong enough; video is a pre-registered v2 ablation, not a feature. | `research/03` |
| C4 | Does text add value beyond audio? | **Open:** text is the strongest signal in US data, but ASR fails in Kannada; human transcription bridges research scale. | `research/02`, `research/04` |
| C5 | Is the signal depression or fatigue? | **Open:** include sleep/anaemia/thyroid covariates and a competing "tired mother" model. | `research/02` |
| C6 | Does English/general depression transfer to Kannada/Hindi PPD? | **Open:** assume English→Indic is the weak direction. | `research/04` |
| C7 | How much data is needed? | **Answered (approx.):** audio stage 1 at 60–100, stage 2 at 150–250, stage 3 at 400–600; validation 550–750. | `research/02`, `research/06` |
| C8 | Can the model abstain safely? | **Answered (design):** availability-aware gate + conformal abstention; report risk–coverage. | `research/06` |

## D. Product and workflow

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| D1 | Where in the care pathway? | **Answered:** HBNC days 14/21/28/42, 6-week check, ANC booking, 24–28 weeks. | `research/01` |
| D2 | Who operates it? | **In progress:** likely ASHA/ANM; needs frontline survey. | `docs/surveys/06` |
| D3 | What output format? | **In progress:** risk band + modality contributions + abstention; needs clinician testing. | `docs/surveys/01`, `docs/surveys/02` |
| D4 | Acceptable false-positive burden? | **Open:** clinician interviews; set threshold by net benefit. | `docs/EXPERIMENT_PLAN.md` |
| D5 | Would clinicians use audio-only? | **In progress:** needs assessment. | `docs/surveys/01` |
| D6 | Escalation pathway? | **Answered:** deterministic layer; Tele-MANAS 14416, 181, 1098, 112; named on-call psychiatrist. | `research/07` |

## E. Ethics, law, governance

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| E1 | IEC only, or CDSCO too? | **Answered:** silent Phase 1 (no output to clinician or mother) = IEC only. If output reaches care, it becomes a clinical investigation. | `research/07` |
| E2 | How does DPDP apply? | **Answered:** core duties from 13 May 2027; SPDI 2011 and ICMR 2017 bind now. Build to DPDP now; no sensitive-data category. | `research/07` |
| E3 | Can recordings train models? | **Open:** separate consent tick-box; ethics and DSA negotiation. | `research/07` |
| E4 | Data-sharing model? | **Open:** DSA per site; hospital as fiduciary; India-region storage. | `research/07` |
| E5 | Retention? | **Answered (proposed):** raw A/V 3 years post-publication, consent forms 10 years, features until model retirement; destruction certificate. | `research/07` |
| E6 | Accountability for a miss? | **Open:** allocate in DSA and protocol before deployment; PI/institution for conduct, clinician for care, developer for design defects. | `research/07` |

## F. Evaluation and publication

| # | Question | Answer / status | Source |
|---|----------|-----------------|--------|
| F1 | Primary metric? | **Answered:** ΔAUROC over clinical + EPDS, with sensitivity at fixed specificity, calibration and net benefit secondary. | `docs/EXPERIMENT_PLAN.md` |
| F2 | Sample size? | **Answered:** pilot 120–150; validation 550–750 (~100 interview-confirmed cases). | `research/06`, `research/11` |
| F3 | What is clinically meaningful? | **Open:** clinician panel; provisional ΔAUROC ≥0.05 and a net-benefit window. | `docs/CLINICAL_PROTOCOL.md` |
| F4 | Reporting guideline? | **Answered:** TRIPOD+AI, STARD 2015, PROBAST+AI self-assessment; DECIDE-AI for deployment. | `research/10` |
| F5 | First paper? | **Answered:** EPDS leakage audit / benchmark protocol (needs no new data), then feasibility paper. | `research/10` |
| F6 | What would make a reviewer reject? | **Answered:** small n, no external validation, EPDS leakage, synthetic data, cultural validity, missing calibration. Mitigations in `research/10` §6. | `research/10` |

---

## The three questions that decide the project

1. **What is the label, and how do we know it is right?** (A1–A6)
2. **Can we recruit a representative sample, including mild and moderate cases?** (B1–B4)
3. **Does any modality add information beyond a validated questionnaire?** (C1–C7)

A project that answers these honestly is publishable even if the model
underperforms. A project that builds a beautiful four-modality architecture
without them is not.
