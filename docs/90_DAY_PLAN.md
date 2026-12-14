# The First 90 Days

**Version:** 1.0 · **Start:** week of 15 December 2026 · **Owner:** Abhinav (coordination), Nisha (clinical), Navami (field)

This is the executable version of `plan.md` §14. Every task has an owner and a
definition of done. If a task slips, the date moves — not the scope.

**End state at day 90:** protocol frozen, IEC submitted, labelling manual signed,
public-data pipelines running, one pilot site ready, first paper drafted.

---

## Week 1–2 — Ratify and unblock

| # | Task | Owner | Done when |
|---|------|-------|-----------|
| 1.1 | Team meeting: ratify decisions D1–D8 in `plan.md` §4 | All | Minutes circulated; any change written into `plan.md` |
| 1.2 | Appoint faculty PI; confirm NIMHANS supervision role | Nisha | Named PI with institutional signature authority |
| 1.3 | Confirm the two recruitment sites in principle | Navami | Verbal yes from BBMP UPHC and one private maternity OPD |
| 1.4 | Create encrypted storage (India region) and repo structure | Abhinav | Access log exists; no data yet |
| 1.5 | Download DAIC-WOZ + E-DAIC under EULA; request Androids, MODMA | Abhinav | Files on disk; access emails archived |
| 1.6 | Pull MAASTHI Kannada EPDS dataset from OSF (CC0) | Abhinav | CSV + codebook read; missingness summarised |
| 1.7 | Draft one-page concept note for sites (English + Kannada) | Nisha | Two pages max; no jargon; reviewed by Navami |

**Failure mode to avoid:** starting model work before 1.1 and 1.2 are done. The
decisions change what gets built.

---

## Week 3–4 — Protocol and instruments

| # | Task | Owner | Done when |
|---|------|-------|-----------|
| 2.1 | Protocol v0.9 circulated to psychiatrist + obstetrician advisors | Nisha | Comments returned in writing |
| 2.2 | Draft labelling manual v0.1 (MINI/SCID decision rules, severity, edge cases) | Nisha + advisor | Covers: bipolar, psychosis, grief, thyroid, anaemia, infant loss |
| 2.3 | Schedule labelling workshop; write 8–10 vignettes | Nisha | Vignettes span mild / moderate / severe / uncertain / exclude |
| 2.4 | Commission Kannada + Hindi translation and back-translation of EPDS, PHQ-9, GAD-7, PIS/ICF | Navami | Back-translation discrepancies resolved and documented |
| 2.5 | Build QC gate + audio feature extractor on DAIC-WOZ | Abhinav | 120 features extracted; QC report per file |
| 2.6 | Draft EPDS leakage audit protocol (paper 1) | Abhinav | One page: datasets, leaky-feature taxonomy, re-analysis plan |

**Watch:** the EPDS has existing Kannada and Hindi translations. Use them; do
not commission a fresh translation without checking. Back-translation is for
the consent documents and any new items.

---

## Week 5–6 — Labels and ethics package

| # | Task | Owner | Done when |
|---|------|-------|-----------|
| 3.1 | Run labelling workshop (half day) | Nisha | κ computed on vignettes; target ≥0.70 or manual revised |
| 3.2 | Labelling manual v1.0 signed off | Nisha + advisor | Two clinicians sign; version frozen |
| 3.3 | Assemble ethics package: PIS, ICF, DMP, safety SOP, DSA draft, CVs | Nisha + PI | Package complete against the IEC checklist |
| 3.4 | Site visits: BBMP UPHC, private OPD, St John's | Navami | Room, power, privacy, patient flow assessed with `docs/surveys/03` |
| 3.5 | Clinical-only baseline on MAASTHI | Abhinav | Elastic net + calibration; AUC with CI documented |
| 3.6 | Audio baseline with permutation + domain controls | Abhinav | Permutation ≈0.5; domain classifier reported |
| 3.7 | Complete `docs/surveys/01` with 10–15 clinicians | Nisha | Responses entered; themes summarised |

The labelling workshop is the single most important meeting of the quarter. If
κ is low, the project has a label problem, not a model problem — fix it now.

---

## Week 7–8 — Submission preparation

| # | Task | Owner | Done when |
|---|------|-------|-----------|
| 4.1 | IEC submission (lead EC, Single Ethics Review route) | PI + Nisha | Acknowledgement receipt with reference number |
| 4.2 | Consent forms back-translated; cognitive test with 3 volunteers | Navami | Teach-back succeeds for questions 1, 2, 6 in `docs/CONSENT_KIT.md` |
| 4.3 | Hire or shortlist two female Kannada-speaking RAs | Navami | Interview panel done; offer letters pending IEC |
| 4.4 | Text pipeline rung 0: TF-IDF + logistic regression on public transcripts | Abhinav | Baseline AUROC with CI; prompt-only baseline alongside |
| 4.5 | Pre-registration draft (OSF) + CTRI observational registration draft | Abhinav + PI | Estimand, exclusions, analysis plan written before data |
| 4.6 | Draft TRIPOD+AI checklist | Abhinav | All 27 items mapped to protocol sections or marked pending |

**Reality check:** 4–6 months to first participant is the planning assumption.
If the EC asks for a full board review, the pilot slides by a quarter. The
public-data work absorbs the wait.

---

## Week 9–12 — Dry run and first paper

| # | Task | Owner | Done when |
|---|------|-------|-----------|
| 5.1 | Respond to IEC queries; resubmit if needed | PI + Nisha | No open queries |
| 5.2 | Dry run at Site A with staff role-play (5 sessions) | Navami + RAs | ≥90% of CRF fields complete; timing recorded |
| 5.3 | Finalise devices, mics, storage, backup | Abhinav | Two identical kits; restore tested |
| 5.4 | Submit EPDS leakage audit abstract to ML4H (or JMIR MH protocol) | Abhinav | Submitted with confirmation |
| 5.5 | Build the fusion skeleton (availability-aware gate) on public data | Abhinav | Runs end-to-end; unit tests pass |
| 5.6 | Team retrospective: what changed, what to cut | All | Updated risk register; next-quarter plan |

**Day 90 gate:** IEC submitted, protocol frozen, labelling manual signed,
public-data pipelines reproducible, pilot site ready, paper 1 drafted.

---

## What "done" means for each workstream

| Workstream | Day-90 artefact |
|------------|-----------------|
| Clinical | Protocol v1.0 + signed labelling manual |
| Ethics | Submitted IEC package + DSA draft |
| Field | Two site agreements + trained RAs + dry-run report |
| ML | Reproducible clinical, audio and text baselines on public data |
| Writing | Leakage-audit abstract + pre-registration draft |
| Data | MAASTHI analysed; DAIC-WOZ pipeline running; storage live |

---

## Risks specific to this quarter

| Risk | Trigger | Response |
|------|---------|----------|
| Faculty PI not appointed by week 4 | No PI | Escalate to department head; the project cannot submit to an IEC without one |
| Labelling κ <0.70 | Workshop result | Rewrite manual, re-run workshop; do not proceed to data collection |
| Site says no after verbal yes | Week 6 review | Activate backup site (St John's); do not lower the bar to a psychiatry OPD |
| IEC requires full board | Week 9 letter | Absorb with public-data work; do not start recruitment |
| DAIC-WOZ access delayed | Week 2 | Use E-DAIC or Androids; MAASTHI work proceeds independently |
| Team bandwidth | Any slipped task | Cut video entirely, cut paper 2, protect the labelling and IEC path |

---

## Do not do in the first 90 days

- Do not train a fusion model on synthetic data and report a number.
- Do not promise a site a deployment date.
- Do not recruit a single participant before IEC approval.
- Do not collect video "just in case".
- Do not submit an abstract claiming results you do not have.
- Do not let the EPDS be both a feature and the label in the same experiment.

---

## Weekly rhythm

- **Monday 30 min:** workstream stand-up (clinical, field, ML).
- **Friday 15 min:** written update — what moved, what is stuck, what changed.
- **Monthly:** risk register review + IEC progress note.
- **End of quarter:** retrospective and re-plan.

Keep the Friday updates in one file (`docs/updates/`). They become the methods
section's recruitment narrative and the funder's progress report.
