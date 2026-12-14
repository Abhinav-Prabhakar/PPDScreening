# Clinical Protocol (Draft v0.1)

**Title:** Multimodal identification of postpartum depression in Indian women:
a prospective diagnostic accuracy study

**Sponsor / institution:** [TBD]
**Principal investigator (clinical):** [TBD]
**Co-investigators:** Nisha, Navami, Abhinav, [clinical advisors]
**Version:** 0.2 — for clinical co-author review, not for IEC submission yet
**Date:** 2026-12-14
**Design note:** this protocol covers the validation study (Track B). The pilot
(Track A, n=120–150, EPDS-primary) is a separate, earlier protocol amendment.
Phase 1 is **silent**: no model output is shown to clinicians or participants.

---

## 1. Background

Postpartum depression (PPD) affects roughly 22% of Indian mothers on screening
instruments, with interview-confirmed prevalence around 12.5–18%. It is
associated with impaired maternal functioning, poorer infant development, and
suicide — which accounted for 18.6% of maternal deaths in Kerala in 2019–20.

India has no universal perinatal depression screening programme. Screening is
opportunistic; the EPDS is validated in several Indian languages with optimal
cut-offs between 9 and 13, but is inconsistently used and inconsistently
followed by referral. Tertiary psychiatric settings see predominantly severe
cases, so mild and moderate depression is under-represented in any dataset
recruited there.

Voice, facial and linguistic markers of depression have been studied
internationally, but evidence in Indian perinatal populations is thin, and
almost no study has tested whether such markers add information beyond a
validated questionnaire and basic clinical risk factors. Most published
multimodal depression studies also suffer from methodological problems —
subject leakage, prompt leakage, and absent external validation.

This study asks a narrow, answerable question: **do audio, text and video
markers improve identification of clinically diagnosed PPD over a strong
clinical + EPDS baseline, in Indian women?**

---

## 2. Objectives

### Primary
Estimate the incremental discriminative performance (ΔAUROC) of a multimodal
model (clinical + EPDS + audio + text, with optional video) over a baseline of
clinical risk factors + EPDS, against a blinded clinical reference diagnosis.

### Secondary
1. Estimate sensitivity, specificity, PPV, NPV and calibration at pre-specified
   thresholds.
2. Estimate the incremental value of each modality individually.
3. Assess performance when video is unavailable (availability-aware gating).
4. Estimate performance by language (Kannada / Hindi / English) and site.
5. Describe the acceptability and feasibility of the recording protocol.
6. Describe the distribution of EPDS scores and the local optimal threshold.

### Exploratory
- Association between acoustic/linguistic features and symptom dimensions.
- Whether a triage/abstention band can safely defer 20–30% of cases.
- Longitudinal change in a subset followed to 6 months.

---

## 3. Design

Prospective, cross-sectional diagnostic accuracy study with a nested
feasibility cohort and optional longitudinal follow-up.

- **Index tests:** EPDS, PHQ-9, GAD-7, clinical risk form, 5-task audio sample
  (~6 min), human transcript of participant speech. Video is an optional
  sub-study, not part of the primary index test.
- **Reference standard:** blinded structured clinical interview (MINI-Plus or
  SCID-5-RV) by a trained psychiatrist or clinical psychologist, within 14 days
  of the index assessment.
- **Blinding:** the reference assessor does not see EPDS scores, model outputs,
  or the recordings. The RA who collects the index data does not know the
  reference diagnosis.
- **Silent phase:** no model output reaches the clinician or participant in this
  protocol. The model is evaluated retrospectively against the reference
  standard. This is what keeps the study outside the CDSCO clinical-
  investigation pathway and is a deliberate ethical choice.
- **Reporting:** STARD 2015 and TRIPOD+AI.

---

## 4. Setting and participants

### Sites
Two to four sites, deliberately spanning the severity spectrum:
- **BBMP UPHC / maternity home immunisation clinic** — mild, public, high volume.
- **Private maternity OPD** — moderate, insured, high volume.
- **NIMHANS Perinatal Psychiatry** — severe anchor, supervision, reference
  standard (not a recruitment engine).
- Community/HBNC recruitment via ASHA where feasible.

Psychiatric recruitment alone is excluded by design (spectrum bias).

### Inclusion
- Age ≥18 (under-18 mothers are excluded from Phase 1; a separate sub-study may
  follow).
- Delivered within the last 12 months.
- Able to converse in Kannada, Hindi or English.
- Willing to provide audio recording; video optional and separately consented.
- Written informed consent.

### Exclusion
- Current psychosis or mania.
- Severe medical illness precluding interview.
- Infant loss or stillbirth in the index pregnancy (separate protocol).
- Unable to consent.
- Previously enrolled in the same study.

---

## 5. Sample size

**Track A pilot:** 120–150 analysable women. This estimates consent (target
≥50%), usable-recording rate (target ≥70%), session duration (target ≤50 min),
mild-band proportion (target ≥20%) and internal signal. It is **not** powered
for a clinical-validity claim.

**Track B validation:** primary target **~100 interview-confirmed cases**,
giving a sensitivity of 0.85 with a 95% CI of roughly ±0.07. At an
interview-confirmed prevalence of 15–18%, this requires **550–750 women**
screened and enrolled, before accounting for dropout and language strata.

The validation study is powered for a **large** incremental effect
(ΔAUROC ≥0.05). If the true effect is smaller, the result will be reported as
an estimate with a CI, not as a significance claim. This is stated in advance.

---

## 6. Procedures

### 6.1 Recruitment
- Identified by site staff from appointment lists; approached by a trained
  female RA in a private space.
- No approach during acute distress, bereavement, or in the presence of family
  unless the woman is alone and able to consent freely.

### 6.2 Visit 1 — index assessment (~45 min)
1. Eligibility and consent.
2. Clinical and demographic CRF.
3. EPDS, PHQ-9, GAD-7 (RA-administered where literacy is low).
4. Audio elicitation (5 tasks, ~6 min); video optional for the sub-study.
5. Safety check and escalation if triggered.
6. Transport reimbursement; information sheet.

### 6.3 Reference assessment (within 14 days)
- MINI-Plus or SCID-5-RV by a blinded clinician, in the participant's language.
- Lifetime mania and psychosis modules administered.
- Severity rated (mild/moderate/severe) per the labelling manual.
- Inter-rater reliability: 10% of interviews double-rated.

### 6.4 Optional follow-up (3 and 6 months)
- EPDS, PHQ-9, service use, and a brief audio sample.
- Enables exploratory longitudinal analysis; not the primary objective.

---

## 7. Index tests and data

| Domain | Instrument / method |
|--------|--------------------|
| Depression screen | EPDS (primary), PHQ-9 (secondary) |
| Anxiety | GAD-7 |
| Clinical risk | Structured CRF: prior depression, antenatal depression/anxiety, IPV, social support, marital relationship, sleep, parity, delivery mode, preterm, income, education |
| Audio | 5 tasks: free narrative (last two weeks), optional birth narrative, picture description, reading passage, sustained phonation + counting |
| Video | Optional sub-study only; 60–90 s frontal clip; features extracted on-device, frames deleted within 24 h |
| Text | Human transcript of participant turns only (research-scale transcription; ASR is a deployment concern) |

**Leakage controls:** interviewer speech is excluded from text models; EPDS
administration is not recorded; metadata (site, device, timestamp) is never a
feature.

---

## 8. Reference standard and labels

**Primary label:** DSM-5-TR major depressive episode with peripartum onset,
confirmed by structured interview, within the pre-specified window
(6–12 weeks postpartum for the primary analysis; 0–12 months for secondary).

**Severity:** clinical judgement per the labelling manual, informed by symptom
count and functional impairment.

**Exclusions from the primary analysis:** bipolar disorder, psychosis,
substance-induced disorder. These participants remain in a safety analysis.

**Inter-rater reliability:** target κ ≥0.70 before main data collection;
adjudication by a third clinician where raters disagree.

---

## 9. Safety

| Trigger | Action |
|---------|--------|
| EPDS item 10 > 0 | Same-day clinician contact and safety assessment, regardless of total score |
| Any disclosure of self-harm | Immediate risk assessment; safety plan; Tele-MANAS 14416 or DMHP referral |
| Psychosis / mania suspected | Same-day psychiatric referral |
| IPV disclosure | Private safety assessment; do not involve family; site protocol |
| Distress during recording | Pause; comfort; offer to stop; follow-up |

A named clinician is on call during all data collection hours. Every event is
logged. "Low model risk" never overrides a positive safety trigger.

---

## 10. Data management

- Audio: WAV 48 kHz/24-bit; video: 1080p; encrypted at rest.
- Identifiers separated from study data; linkage key held by the PI.
- Access limited to named team members; audit log maintained.
- No cloud sync; no WhatsApp; no email of recordings.
- Retention per IEC approval (default 5 years), then secure deletion.
- De-identified features and code released where consent permits.

---

## 11. Statistical analysis

**Primary estimand:** ΔAUROC of full model vs clinical + EPDS baseline, with
patient-clustered bootstrap 95% CI and a permutation test on the modality block.

**Secondary:** sensitivity/specificity at pre-specified thresholds; PPV/NPV at
local prevalence; calibration slope/intercept and Brier score; decision curve
analysis.

**Splitting:** patient-level nested cross-validation; 15–20% locked test set;
external validation at a second site.

**Subgroups:** language, site, education, parity, audio quality, availability
pattern.

**Missing data:** multiple imputation for clinical variables; missing modalities
handled by the availability-aware model and reported as a separate stratum, not
silently imputed.

Full detail: `docs/EXPERIMENT_PLAN.md`.

---

## 12. Ethics

- IEC approval at every site before any data collection. Phase 1 is silent (no
  model output to clinicians or participants); this is stated in the protocol
  and the consent form.
- Written informed consent; separate consent for audio, video, model training
  and secondary use.
- No diagnosis given to participants; referral pathway provided where indicated.
- DPDP Act 2023 compliance; data minimisation; purpose limitation; India-region
  storage; 72-hour breach process.
- Compensation non-coercive and IEC-approved (₹300–500 + travel, disclosed).
- Under-18 mothers excluded from Phase 1.
- CTRI observational registration and OSF pre-registration of the analysis plan.
- Named on-call psychiatrist and printed Tele-MANAS 14416 / 181 / 1098 / 112.

Full detail: `research/07-ethics-regulatory-india.md` and
`docs/surveys/04-labeling-protocol-workshop.md`.

---

## 13. Limitations (to be written into the protocol, not discovered later)

1. Single-country, multi-site design limits generalisability beyond similar
   Indian settings.
2. Reference standard is clinical interview, which has its own reliability
   limits.
3. Video is not part of the primary index test; the optional sub-study cohort
   will be self-selected and underpowered for a ΔAUC claim.
4. The study is powered only for large incremental effects (ΔAUROC ≥0.05).
5. Recording conditions in a busy hospital are not laboratory-controlled; fan
   noise, infant crying and code-switching will produce unusable samples.
6. Human transcription is used at research scale; ASR performance in real
   Kannada/Hindi clinical speech is currently inadequate for deployment.
7. Follow-up is short; the model is a point-in-time screener, not a prognostic
   tool.
8. Synthetic or public-data development cannot substitute for local validation.

---

## 14. Timeline (indicative)

| Phase | Duration | Milestone |
|-------|----------|-----------|
| Protocol & labelling manual | 6–8 weeks | Signed off by clinical panel |
| IEC submission | 1–3 months | Approval at first site (4–6 months to first participant is realistic) |
| Pilot (Track A, n=120–150) | 12 weeks | Feasibility report, go/no-go for Track B |
| Main recruitment (Track B) | 15–18 months | 550–750 enrolled, ≥100 interview-confirmed cases |
| Analysis & manuscript | 4–6 months | Primary paper submitted |

---

## 15. Appendices (to be attached)

- A. Participant information sheet and consent forms (English/Kannada/Hindi)
- B. EPDS, PHQ-9, GAD-7 (licensed/attributed)
- C. Clinical CRF
- D. Recording SOP
- E. Labelling manual
- F. Safety and escalation SOP
- G. Data management plan
- H. Interview guides and survey instruments (`docs/surveys/`)
