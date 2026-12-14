# Ground-Truth Labelling Protocol — Clinical Panel Workshop

**Version:** 0.1
**Purpose:** Fix the reference standard before any data is collected.
**Participants:** 3–5 clinicians (at least 2 psychiatrists), 1 study coordinator
**Duration:** 2 hours
**Output:** A signed-off labelling manual + a calibrated rater panel + a CRF.

> If this workshop does not happen, the project has no target variable. Every
> downstream result will be unfalsifiable.

---

## Why this exists

The team's current plan implies three different things at once:
1. EPDS score is an input feature.
2. EPDS score is the label.
3. A clinician makes the final diagnosis.

These cannot all be true. If EPDS is both input and target, the model learns to
predict EPDS, not depression. If a clinician's diagnosis is the target, the
model must be evaluated against that, blind, with agreement measured.

This workshop decides, in writing, which one it is.

---

## Agenda

| Time | Item |
|------|------|
| 0:00 | Welcome, purpose, and the one decision we must make today |
| 0:10 | Presentation: the three candidate reference standards and their trade-offs |
| 0:30 | Exercise 1 — rate 6 written vignettes independently |
| 1:00 | Discussion: where raters disagreed and why |
| 1:25 | Exercise 2 — rate 2 video/audio vignettes (if available) |
| 1:50 | Agree the labelling rule, severity bands, and escalation triggers |
| 2:00 | Assign CRF ownership; schedule follow-up |

---

## The three candidate reference standards

| Option | Definition | Pros | Cons |
|--------|-----------|------|------|
| **A. EPDS threshold** | Case = EPDS ≥ local cut-off (e.g. 13) | Cheap, standardised, high sensitivity | Not a diagnosis; somatic overlap; culturally variable; cannot distinguish bipolar/psychosis |
| **B. Clinical diagnosis** | DSM-5-TR / ICD-11 major depressive disorder with peripartum onset, assessed by psychiatrist | Clinically meaningful; gold standard | Expensive; rater variability; needs blinding; harder to scale |
| **C. Composite** | Case = clinical diagnosis OR EPDS above threshold with functional impairment; severity by clinical judgement | Captures spectrum; pragmatic | Complex; harder to report; risk of unclear definitions |

**Recommendation to discuss:** Option B as the primary reference standard, with
EPDS retained as a *predictor* and as a secondary comparison, and a
structured interview (MINI or SCID) administered by a trained rater. If
resources forbid that, Option C with a written decision rule.

---

## Exercise 1 — Vignette calibration

Each rater independently scores six vignettes (below). No discussion until all
six are scored. Then compare.

For each vignette, record:
- Diagnosis: [ ] No disorder [ ] Adjustment/baby blues [ ] Mild MDD
  [ ] Moderate MDD [ ] Severe MDD [ ] Anxiety disorder [ ] Bipolar
  [ ] Psychosis [ ] Uncertain
- Would you refer? [ ] No [ ] Routine [ ] Urgent [ ] Emergency
- EPDS you would expect: ____
- Confidence (1–5): ____

### Vignette template (write 6, covering the spectrum)

```
CASE ___
Age: __   Postpartum day/week: __   Parity: __   Setting: OPD / ward / home
Obstetric history: ...
Psychiatric history: ...
Presenting complaint (in the patient's words): "..."
Observed behaviour: ...
Family/social context: ...
Sleep/appetite/function: ...
Answer to direct question about self-harm: ...
```

**Required case mix (write one of each):**
1. Clear severe PPD with suicidal ideation → tests emergency escalation.
2. Moderate PPD without suicidal ideation.
3. Mild depressive symptoms that do not meet threshold (baby blues).
4. Postpartum anxiety without depression.
5. Bipolar disorder presenting as "depression" → tests the screening trap.
6. A woman with low EPDS but clear clinical concern (masking / somatic
   presentation / family answering for her).

*Vignette 6 is the most important. If raters disagree there, the label
definition is not ready.*

---

## Exercise 2 — Multimodal vignette (if pilot recordings exist)

Play 60–90 seconds of audio (and video if consented). Raters score blind to the
EPDS. Then reveal the EPDS and ask:
- Did the recording change your impression? In which direction?
- What did you notice? (record exact words)
- Would you want this in your workflow?

Purpose: early signal on whether the modalities carry information a clinician
can see, and whether clinicians anchor on the score once shown.

---

## Decisions to record in the manual

### D1. Case definition
Primary reference standard: ______________________
Instrument: [ ] MINI [ ] SCID-5 [ ] Clinical interview only [ ] Other: ______
Who administers: ______________________
Training required: ______________________
Blinding: the assessor must NOT see model outputs or EPDS before interview.
[ ] Agreed

### D2. Severity bands
Mild: ______________________
Moderate: ______________________
Severe: ______________________
Based on: [ ] Symptom count [ ] Functional impairment [ ] Clinical judgement
[ ] Standardised instrument bands

### D3. Time window
PPD onset window studied: [ ] 0–6 weeks [ ] 0–3 months [ ] 0–6 months
[ ] 0–12 months [ ] Antenatal + postpartum
Rationale: ______________________

### D4. Exclusion criteria
- [ ] Bipolar disorder (why: screening for unipolar depression misclassifies it)
- [ ] Postpartum psychosis
- [ ] Active substance use
- [ ] Severe medical illness
- [ ] Cognitive impairment
- [ ] Infant loss / stillbirth (sensitivity — separate protocol needed)
- [ ] Age <18 (assent + guardian consent required)
- Other: ______________________

### D5. Disagreement resolution
Two raters; if disagree → third adjudicator. Final label by consensus.
Record both initial ratings for IRR.
[ ] Agreed

### D6. Inter-rater reliability target
Cohen's kappa (2 raters) or Fleiss' kappa (>2) ≥ ______ before main data collection.
If below: revise vignettes and retrain.

### D7. Escalation triggers (independent of the model)
- Any disclosure of self-harm/suicide → immediate clinician review, same day.
- Any disclosure of IPV → private safety assessment, documented.
- Psychosis or mania suspected → urgent psychiatric referral.
- Mother unable to care for infant / infant safety concern → child protection pathway.
[ ] Agreed; named responsible person: ______________________

### D8. What the model is allowed to output
- [ ] Probability of case (primary reference standard)
- [ ] Severity band
- [ ] Referral recommendation
- [ ] Nothing without clinician review
[ ] Agreed

---

## Calibration results sheet

| Vignette | Rater 1 | Rater 2 | Rater 3 | Consensus | Agreement |
|----------|---------|---------|---------|-----------|-----------|
| 1 severe + SI | | | | | |
| 2 moderate | | | | | |
| 3 mild | | | | | |
| 4 anxiety | | | | | |
| 5 bipolar | | | | | |
| 6 masked/low EPDS | | | | | |

Overall kappa: ______   Interpretation: ______
Action if < target: ______________________

---

## Deliverables from the workshop

1. **Labelling manual** (2–4 pages): definitions, decision rules, vignettes,
   escalation triggers, version number.
2. **CRF** (case report form): the exact fields collected at each assessment.
3. **Rater training pack**: vignettes + answer key + a 1-hour training session.
4. **Blinding procedure**: who holds the model outputs, who holds the labels.
5. **Signed attendance sheet** for the ethics file.

---

## Common failure modes to avoid

- **Rater sees the EPDS before the interview.** Anchoring inflates agreement and
  destroys independence. The EPDS is collected by a separate RA.
- **Rater knows the model's prediction.** Same problem, worse.
- **Severity defined post hoc by the PI.** Write the rule now.
- **Using the same clinician who recruited the patient.** Introduces allegiance
  bias; use an independent assessor where possible.
- **No plan for the woman who screens positive but is lost to follow-up.**
  Decide the denominator now: intention-to-diagnose vs complete-case.
