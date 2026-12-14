# Clinician & Field Research Instruments — Index

This folder contains the primary research instruments for the PPD multimodal
screening project. They exist to answer questions that literature review cannot:
what Indian clinicians actually do, what they would trust, what data they can
give us, and what a clinically usable system must look like.

**Status:** drafts for clinical co-author review. None of these may be fielded
until (a) a clinician co-author has signed off on wording, and (b) the
Institutional Ethics Committee (IEC) has approved the protocol. Surveying
doctors about their practice is usually low-risk, but anything that involves
patient data, recording, or attribution requires approval.

---

## The instruments

| # | File | Who it is for | n target | Time | Mode |
|---|------|---------------|----------|------|------|
| 01 | `01-clinician-needs-assessment.md` | Psychiatrists, obstetricians, paediatricians, medical officers, clinical psychologists | 30–60 | 12–15 min | Google Form / paper |
| 02 | `02-doctor-interview-guide.md` | 8–12 purposively sampled clinicians | 8–12 | 45–60 min | In person / video |
| 03 | `03-site-feasibility-questionnaire.md` | One per partner hospital / clinic | 4–8 sites | 20 min | With site lead |
| 04 | `04-labeling-protocol-workshop.md` | Clinical panel defining ground truth | 3–5 raters | 2 h workshop | In person |
| 05 | `05-patient-pilot-instrument.md` | Pilot participants (postpartum mothers) | 120–150 (first 20–30 calibrate) | 35–45 min | In person, female RA |
| 06 | `06-frontline-worker-survey.md` | ASHA / ANM / AWW / community health workers | 15–25 | 15 min | In person, local language |

---

## Why each one exists

**01 — Needs assessment.** Quantifies current screening practice, tool use,
barriers, and attitudes to AI. Gives us the denominator: if 80% of obstetricians
already use PHQ-9, our design changes. If most do nothing, the design changes
again. Also produces the "clinician acceptability" table for the paper.

**02 — Interviews.** The survey tells us *what*; interviews tell us *why* and
*how*. Critical-incident probing ("tell me about a case you almost missed")
surfaces the tacit signals clinicians use, which is exactly the raw material for
feature design. Also the place to test reaction to mock model reports.

**03 — Site feasibility.** Prevents the classic student-project failure of
assuming a hospital can host data collection. Captures patient volume, space,
privacy, staffing, IEC status, and who signs what. One per site, filled with the
site lead, not emailed blind.

**04 — Labelling protocol.** The single most important scientific decision in
the project is what "PPD" means in the labels. This workshop forces the clinical
panel to commit to a reference standard, severity rules, blinding, and
adjudication *before* data collection. Without it, the model has no target.

**05 — Patient pilot.** The actual data-collection instrument: clinical form,
validated scales, and the audio/video elicitation script with recording specs.
Calibrated on the first 20–30 women, then run at 120–150 to estimate duration,
refusal, unusable-recording rates and the mild/moderate case mix before the
validation study.

**06 — Frontline survey.** ASHA/ANM workers are the most plausible deployment
channel in India and the least consulted. Their constraints (literacy, phone,
time, trust) determine whether the system is usable outside a tertiary hospital.

---

## Administration rules (all instruments)

1. **Language.** English drafts are the master. Translate to Kannada and Hindi
   first (Bangalore + national), then Telugu/Tamil if sites require. Use
   forward-back translation by two independent bilingual speakers; reconcile
   with the clinical co-author. Never machine-translate and field directly.
2. **Neutral wording.** No question may imply that AI is good, that screening is
   mandated, or that a particular answer is expected. Attitude items are paired
   positive/negative.
3. **Anonymity.** Clinician surveys are anonymous by default; the identifier is
   a site code only. Interviews are pseudonymised (P01, P02…), audio deleted
   after transcription unless consent says otherwise.
4. **No patient data in clinician instruments.** Site feasibility asks about
   *aggregate* volumes and *access*, never individual records.
5. **Pilot first.** Every instrument goes to 2–3 friendly clinicians before
   wide distribution. Record completion time and ambiguous items.
6. **Analysis plan up front.** Each instrument file ends with its analysis plan
   so the team does not collect data it never uses.

---

## Recruitment of clinicians

- Start with the professor's network and the NIMHANS contacts already made.
- Snowball: ask each interviewee for two colleagues (one psychiatrist, one
  obstetrician).
- Include at least: 2 psychiatrists, 3 obstetricians, 2 paediatricians,
  1 medical officer at a PHC, 1 clinical psychologist, 1 ASHA supervisor.
- Deliberately include one clinician who is sceptical of AI. The sceptics
  produce the most useful design constraints.
- Do **not** promise authorship for filling a survey. Authorship follows
  substantive contribution (ICMR norms); say so plainly.

---

## What we do with the results

| Instrument | Feeds into |
|------------|-----------|
| 01 | Product requirements, clinician-acceptability section of paper, feature prioritisation |
| 02 | Feature design, report format, workflow integration, failure-mode list |
| 03 | Site selection, recruitment plan, sample-size feasibility, budget |
| 04 | Label definition, annotation manual, IRR reporting, target metric choice |
| 05 | Data schema, recording SOP, pilot sample-size estimate, consent flow |
| 06 | Deployment model, UI constraints, task-shifting analysis |

---

## Open questions these instruments must answer

1. What does "PPD" mean operationally at each site — EPDS cut-off, PHQ-9, or
   clinician diagnosis? Who assigns severity?
2. At what postpartum timepoints are women actually seen, and by whom?
3. Which language(s) dominate each site, and how much code-switching occurs?
4. Would clinicians accept an audio-only system? Video? What is non-negotiable?
5. What would make a clinician ignore the tool's output?
6. Who is accountable when the tool flags a woman who is later lost to
   follow-up?
7. What data can sites share, in what form, under what agreement, and how long
   does their IEC take?
