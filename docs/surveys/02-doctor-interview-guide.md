# Semi-Structured Interview Guide — Clinicians

**Version:** 0.1 (draft for clinical co-author review)
**Participants:** 8–12 clinicians, purposively sampled
**Duration:** 45–60 minutes
**Mode:** in person or video call; audio-recorded with consent; transcribed
**Interviewer:** one team member; a second takes notes if possible
**Analysis:** reflexive thematic analysis (Braun & Clarke), two coders

---

## Sampling frame

| Role | Minimum | Rationale |
|------|---------|-----------|
| Psychiatrist | 2 | Owns diagnosis and severity |
| Obstetrician | 3 | Sees the population, controls the workflow |
| Paediatrician | 2 | Sees mother at immunisation visits |
| Medical officer (PHC/CHC) | 1 | Represents primary care reality |
| Clinical psychologist | 1 | Delivers the actual therapy |
| ASHA supervisor | 1 | Represents community deployment |

Include at least one clinician who is sceptical of AI screening. Do not
substitute this with a friendly clinician who will validate the idea.

---

## Before the interview

1. Send the information sheet 48 hours ahead.
2. Confirm consent for audio recording separately from consent to participate.
3. Have the mock report (Appendix A) printed or on screen.
4. Test recording. Have a backup phone.
5. Start on time; end on time. Clinicians' time is the scarcest resource in
   this project.

---

## Consent script (read aloud, 2 min)

> "Thank you for making time. We're a student team researching whether a
> multimodal screening tool — voice, video, text and clinical data — could help
> identify postpartum depression earlier in Indian settings. We are not selling
> anything and we are not testing a product today.
>
> This conversation is about your experience. There are no right answers. I'm
> particularly interested in the cases that are difficult, and in what would
> make a tool useless or dangerous in your setting.
>
> With your permission I'd like to record the audio so I don't misquote you. The
> recording stays on an encrypted device, is transcribed with names removed, and
> is deleted after the study. You can ask me to stop or skip anything, and you
> can withdraw afterwards by emailing us. We will not name you in any output —
> you'll be 'Psychiatrist 03' or similar.
>
> Do you have questions before we start? May I record?"

---

## Interview flow

### 1. Warm-up (5 min)

- "Tell me about your work — what proportion of your patients are pregnant or
  postpartum?"
- "What does a typical postnatal consultation look like for you?"

*Purpose: establish context and rapport; note caseload, time pressure, who else
is in the room.*

### 2. Current practice (10 min)

- "How do you currently find out how a mother is feeling emotionally?"
- "Do you use any questionnaire? Which one, and who fills it?"
- "Walk me through what happens when you think a mother is depressed."
- "What happens after you refer? Do you find out whether she got there?"

*Probes: Who asks? When? In front of family? What language? What is documented?
What happens when the family answers for her?*

**Critical incident prompt:**
> "Think of a recent case where a mother had postpartum depression that was
> missed for a while. Tell me what happened, and what in hindsight would have
> caught it earlier."

Then invert:
> "Now a case you caught early. What tipped you off?"

*Purpose: surface tacit diagnostic cues — this is the raw material for feature
design. Record the exact words clinicians use ("she looked blank", "the voice
was flat", "she kept saying she was fine but wouldn't look at the baby").*

### 3. What "PPD" means here (10 min)

- "How do you distinguish baby blues from depression?"
- "How do you decide mild vs moderate vs severe?"
- "Do you see postpartum anxiety without depression? How does it present?"
- "How often is this actually bipolar disorder or psychosis in disguise?"
- "What would you want a screening tool to predict — a score, a diagnosis, a
  need for referral, or a severity band?"

*Probes: What would make you disagree with the EPDS? Do you trust the score or
your judgement? What is the difference between a woman who scores 14 and one who
scores 14 but is coping?*

### 4. The hard cases and the hard conversations (10 min)

- "Which mothers are hardest to identify?" (expect: mild, high-functioning,
  masked, unsupported, stigma, language)
- "How do you ask about self-harm? What do you do if she says yes?"
- "Have you had a situation where asking about depression created a problem
  with the family? What happened?"
- "What do you do when a woman discloses violence at home?"

*Purpose: build the escalation protocol from real practice, not from a guideline.*

### 5. Attitude to the proposed tool (10 min)

Show the **mock report** (Appendix A). Read it aloud if needed.

- "What is your first reaction to this?"
- "What would you do with this in a consultation?"
- "What would make you ignore it?"
- "Which part is useful — the score, the contributing factors, the suggested
  next step, or the comparison with EPDS?"
- "Imagine it says high risk but you think she's fine. What then?"
- "Imagine it says low risk and your instinct says otherwise. What then?"
- "Would you tell the patient the tool's result? How?"

**Modality card sort.** Hand four cards: AUDIO, VIDEO, TEXT, CLINICAL DATA.
> "Rank these by how much you'd trust them, and tell me why. Now rank them by
> how willing your patients would be to provide them."

*Probes: privacy, camera in a postnatal ward, husband's reaction, phone quality,
recording a crying baby, who owns the recording.*

### 6. Workflow and data (8 min)

- "Where would this fit — waiting room, ASHA visit, 6-week check?"
- "Who would operate it? Could a nurse or ASHA do it?"
- "What data do you have that we could realistically use, and what would the
  hospital never share?"
- "What would your ethics committee ask us?"
- "If we wanted 200 mothers over a year, is that possible here? What would break?"

### 7. Closing (5 min)

- "What haven't I asked that I should have?"
- "Who else should I talk to?"
- "Would you be willing to review our protocol when it's drafted?"
- Thanks; explain next steps and how results will be shared.

---

## Interviewer rules

- **Do not defend the idea.** If they attack it, say "tell me more" and write it
  down. Defensiveness destroys data.
- **Follow the specifics.** "Often" is not data; "what happened last time?"
  is.
- **Silence is a tool.** Count to five before rescuing a pause.
- **Don't lead.** "Wouldn't it be useful if…" is banned.
- **Record exact language.** The team will code it later; paraphrase loses the
  signal.
- **Note non-verbal context** (interruptions, who walks in, whether they lower
  their voice).

---

## Analysis plan

1. Transcribe verbatim, remove names/places, assign IDs (PSY-01, OBG-02…).
2. Two coders read three transcripts independently, build a codebook inductively.
3. Reconcile codebook; code remaining transcripts; calculate simple agreement.
4. Organise themes under four pre-specified domains plus emergent ones:
   - Current practice and gaps
   - Diagnostic reasoning and tacit cues
   - Trust, explainability, accountability
   - Workflow, data, and feasibility
5. Produce: a thematic map, a table of "tacit cues clinicians report" (this
   directly informs feature engineering), and a list of hard design constraints.
6. Member-check the summary with 2–3 participants before writing up.

---

## Appendix A — Mock model report (for reaction testing)

```
PERINATAL MENTAL HEALTH — DECISION SUPPORT SUMMARY
Patient: [ID]        Postpartum day: 24        Date: [ ]

RISK: ELEVATED            Model probability: 0.71 (95% CI 0.58–0.82)
Comparison: EPDS 16/30    (above local threshold of 13)

WHAT CONTRIBUTED
  • Questionnaire responses: anhedonia, guilt, sleep difficulty   [high]
  • Voice: reduced pitch variability, longer pauses, slower rate  [moderate]
  • Clinical: prior depressive episode, low perceived support     [moderate]
  • Video: not available

WHAT THIS DOES NOT TELL YOU
  This is not a diagnosis. It does not rule out bipolar disorder,
  postpartum psychosis, or physical causes. It cannot assess risk of harm.

SUGGESTED NEXT STEP
  Clinician review within 48 hours. Consider psychiatry referral.
  If any thought of self-harm is disclosed, follow the escalation protocol.

MODEL INFO
  Trained on [n] women at [sites]. Sensitivity 0.81, specificity 0.78 at this
  threshold in internal validation. Not validated in this population.
```

*The last line is deliberate. Ask clinicians what they think of a model that
admits it is unvalidated locally — their answer predicts whether honest
uncertainty communication is acceptable.*
