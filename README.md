<p align="center">
  <img src="docs/assets/banner.svg" alt="A voice test for the fourth trimester — PPD screening, a research dossier, Bengaluru, December 2026" width="100%">
</p>

<p align="center">
  <img alt="Status: protocol drafting" src="https://img.shields.io/badge/STATUS-PROTOCOL_DRAFTING-A63A24?style=flat-square&labelColor=F6F1E6">
  <img alt="Phase: IEC submission" src="https://img.shields.io/badge/PHASE-IEC_SUBMISSION-1A1815?style=flat-square&labelColor=F6F1E6">
  <img alt="V1: audio, text and clinical" src="https://img.shields.io/badge/V1-AUDIO_%2B_TEXT_%2B_CLINICAL-1A1815?style=flat-square&labelColor=F6F1E6">
  <img alt="License: MIT" src="https://img.shields.io/badge/LICENSE-MIT-6E6557?style=flat-square&labelColor=F6F1E6">
</p>

<p align="center">
  <a href="https://abhinav-prabhakar.github.io/PPDScreening/"><img alt="Open the visual dossier" src="https://img.shields.io/badge/VISUAL_DOSSIER-OPEN_THE_SITE-A63A24?style=flat-square&labelColor=1A1815"></a>
</p>

<br>

> **Does a six-minute speech sample tell a clinician something a validated questionnaire cannot — in a language, a care setting and a population where nobody has measured it?**

India's postnatal contact is the most reliable moment a mother has with the health system. It is also where depression is most often missed: **22%** of Indian mothers screen positive, **12.5–18%** meet criteria on diagnostic interview, and there is **no universal perinatal screening programme**. The EPDS is validated in ten Indian studies, but it arrives as a number, in English or a translation, and depends on who asks and what happens next.

This dossier asks a narrower question. Does voice — the cheapest signal a community health worker can collect — add triage information beyond the EPDS, once leakage, site, device and language are controlled for? The answer may be no. The protocol is built so that a null is a result, not a failure.

---

## I · Five findings that changed the plan

**01 — The field is younger than the pitch.**
Two peer-reviewed multimodal PPD systems exist as of 2026: Videra in the US (n=275, AUC 0.886) and Han et al. in China (n=64, AUC 0.871). Novelty has to be India, language, workflow and evaluation — not modality count.

**02 — The best result did not use video.**
Videra collected video and deliberately excluded it. Text-only (0.860) beat audio-only (0.717) and fusion (0.844). Video is out of v1.

**03 — The only pre-registered, leakage-controlled speech study was null.**
AUC 0.494. A site classifier trained on the same features reached 0.89. The design must survive that result.

**04 — NIMHANS cannot supply the sample.**
Its perinatal clinic runs one half-day a week and redirects mild cases to general practitioners. Recruit where mild and moderate PPD actually sits: immunisation clinics and maternity OPDs.

**05 — No public multimodal PPD dataset exists.**
Not one, in any language. The data problem is the project.

---

## II · The design

<p align="center">
  <img src="docs/assets/study-design.svg" alt="Figure 1: a 24-month, two-track study design. Track A is a 120–150 participant feasibility study from months 4–12 with EPDS labels. Track B is a 550–750 participant validation study from months 12–24 with blinded diagnostic interviews." width="100%">
</p>

<p align="center"><sub><b>Figure 1.</b> Two tracks, sequenced so that the feasibility study produces a paper and a go/no-go while the validation cohort is still being funded.</sub></p>

| | **Track A · Feasibility** | **Track B · Validation** |
|---|---|---|
| **Window** | Months 4–12 | Months 12–24 |
| **Cohort** | 120–150 women | 550–750 women (~100 interview-confirmed cases) |
| **Label** | EPDS ≥13; MINI on a 30–50 subsample | Blinded MINI-Plus / SCID-5-RV on everyone |
| **Question** | Can we recruit, record and label? | Does any modality add value? |
| **Output** | Feasibility paper + go/no-go | Diagnostic accuracy, calibration, external validation |

The primary estimand is **ΔAUROC** of clinical + audio + text over a clinical + EPDS baseline, with a patient-clustered bootstrap interval and a permutation test on the modality block. Sensitivity at fixed specificity, PPV/NPV at local prevalence, calibration slope, decision-curve net benefit and language-subgroup performance are secondary. The full analysis plan, including what would falsify the project, is in [`docs/EXPERIMENT_PLAN.md`](docs/EXPERIMENT_PLAN.md).

---

## III · What this is — and is not

| This is | This is not |
|---|---|
| A clinician-in-the-loop triage aid for the postnatal contact | A diagnostic device, and never a replacement for clinical judgement |
| Audio-first, offline-capable and multilingual | A consumer app, chatbot or therapist |
| Evaluated against a blinded clinical interview | A leaderboard score on synthetic or self-labelled data |
| Designed to abstain and escalate | Allowed to reassure anyone that they are "fine" |
| A protocol that reports a null | A deck claiming four-modality superiority |

Every model is paired with a deterministic safety layer that runs before and regardless of it: EPDS item 10 above zero triggers same-day clinician contact, independent of the score. See [`docs/SAFETY_SOP.md`](docs/SAFETY_SOP.md).

---

## IV · The dossier

| Section | What is inside |
|---|---|
| **The plan** | [`plan.md`](plan.md) — thesis, decisions, roadmap, budget, publication plan · [`docs/90_DAY_PLAN.md`](docs/90_DAY_PLAN.md) — week-by-week execution |
| **The evidence** | [`research/`](research/) — eleven cited memos, from Indian EPDS validations to Kintsugi's collapse · [index](research/README.md) |
| **The protocol** | [`CLINICAL_PROTOCOL.md`](docs/CLINICAL_PROTOCOL.md) · [`EXPERIMENT_PLAN.md`](docs/EXPERIMENT_PLAN.md) · [`SYSTEM_DESIGN.md`](docs/SYSTEM_DESIGN.md) · [`DATA_DICTIONARY.md`](docs/DATA_DICTIONARY.md) |
| **The safeguards** | [`SAFETY_SOP.md`](docs/SAFETY_SOP.md) · [`CONSENT_KIT.md`](docs/CONSENT_KIT.md) · [`PROJECT_CHARTER.md`](docs/PROJECT_CHARTER.md) |
| **The instruments** | [`docs/surveys/`](docs/surveys/00-index.md) — clinician needs assessment, doctor interview guide, site feasibility, labelling workshop, patient CRF, ASHA/ANM survey |
| **The register** | [`RESEARCH_QUESTIONS.md`](docs/RESEARCH_QUESTIONS.md) — every open question and its owner · [`GLOSSARY.md`](docs/GLOSSARY.md) |

Six instruments are written and ready to adapt. The labelling workshop comes before any model development: if two clinicians cannot agree on the label, the model has nothing to learn.

---

## V · Status

| Phase | Window | State |
|---|---|---|
| Foundations — protocol, decisions, public-data baselines | M0–2 | ● in progress |
| Pilot setup — translations, RAs, dry run, IEC | M2–4 | ○ next |
| Track A — 120–150 women, two sites | M4–12 | ○ planned |
| First papers — leakage audit, feasibility | M7–12 | ○ planned |
| Track B — 550–750 women, blinded interviews | M12–24 | ○ funding-dependent |

No data has been collected. No clinical claim is being made. The public-data pipelines are being built against DAIC-WOZ, E-DAIC, Androids, MODMA and the CC0 MAASTHI Kannada EPDS dataset.

---

## VI · The team

| Role | Person |
|---|---|
| Clinical lead — protocol, labels, reference standard | Nisha |
| Data and recruitment — sites, ethics, fieldwork | Navami |
| ML and engineering — pipelines, fusion, evaluation | Abhinav |
| Faculty PI and clinical advisors — psychiatrist, obstetrician, statistician | To be appointed |

---

## VII · Read, cite, reuse

This is an open research workspace. The protocol is published so that clinicians, statisticians and ethics committees can critique it before it is run, not after.

- **Cite:** [`CITATION.cff`](CITATION.cff) — GitHub will offer a citation button.
- **Licence:** MIT. Reuse the instruments; keep the attribution.
- **Contribute:** open an issue with a specific objection. Vague enthusiasm is less useful than a named flaw.
- **Verify:** the research memos are AI-assisted literature scans. Every citation must be checked before it appears in a manuscript.

> **If you are struggling after birth, you are not alone.**
> Tele-MANAS **14416** (24×7, free, multiple languages) · Women Helpline **181** · Emergency **112**.

<br>

<p align="center"><sub>Set in Palatino and Inter. Figures drawn as SVG. Written in Bengaluru, December 2026.</sub></p>
