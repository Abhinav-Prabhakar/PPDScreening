# Frontline Worker Survey — ASHA / ANM / AWW / Community Health Workers

**Version:** 0.1 (translate to Kannada/Hindi; administer orally)
**Target n:** 15–25
**Time:** 15 minutes
**Mode:** in-person, interviewer-administered, local language
**Consent:** verbal, documented on the form with a witness

> This group is the most plausible deployment channel for a PPD screening tool in
> India and the least consulted. Do not design for them without talking to them.

---

## Section A — About you (5)

A1. Role: [ ] ASHA [ ] ANM [ ] AWW [ ] Community health worker [ ] Other

A2. Years in this role: [ ] <1 [ ] 1–3 [ ] 4–10 [ ] >10

A3. Area: [ ] Urban [ ] Urban slum [ ] Peri-urban [ ] Rural

A4. Approximate households/women under your care: ______

A5. Do you have a smartphone? [ ] Yes, own [ ] Yes, shared [ ] No
If yes, do you use it for work? [ ] Yes [ ] No

---

## Section B — What you see (6)

B1. In your experience, how common is sadness or depression after delivery?
[ ] Very rare [ ] Rare [ ] Common [ ] Very common [ ] Don't know

B2. How do you know a mother is not doing well emotionally? (select all)
- [ ] She does not care for the baby
- [ ] She cries
- [ ] She does not talk
- [ ] She looks tired / weak
- [ ] She says she cannot manage
- [ ] Family tells me
- [ ] She stops coming to the centre
- [ ] I don't notice until someone else says
- [ ] Other: ______

B3. What do you usually do when you notice this?
- [ ] Talk to her
- [ ] Tell her family
- [ ] Tell the ANM/doctor
- [ ] Refer to the health centre
- [ ] Nothing — not my role
- [ ] Other: ______

B4. Have you ever been trained on maternal mental health?
[ ] Yes, formal training [ ] Yes, brief orientation [ ] No

B5. Do you ask mothers about their mood during home visits?
[ ] Always [ ] Sometimes [ ] Never

B6. What stops you from asking? (select all)
- [ ] No time
- [ ] Family is always present
- [ ] Not part of my checklist
- [ ] I don't know what to say if she says yes
- [ ] No place to refer
- [ ] Stigma / family reaction
- [ ] I was told not to
- [ ] Other: ______

---

## Section C — A tool in your workflow (7)

*Show a simple mock-up: one question on a phone, a voice recording button.*

C1. If a simple tool on your phone asked 5 questions and recorded 2 minutes of
her voice, could you use it during a home visit?
[ ] Definitely yes [ ] Probably yes [ ] Unsure [ ] Probably no [ ] Definitely no

C2. How long could it take before it becomes a burden?
[ ] <5 min [ ] 5–10 min [ ] 10–15 min [ ] 15–20 min [ ] More is fine

C3. Who should hold the phone during the recording?
[ ] Me [ ] The mother [ ] Either

C4. Would mothers agree to be recorded?
[ ] Most would [ ] Some would [ ] Few would [ ] Don't know

C5. What would make a mother refuse? (select all)
- [ ] Fear husband/family will hear
- [ ] Fear of being labelled "mad"
- [ ] Not understanding why
- [ ] No privacy at home
- [ ] Discomfort with technology
- [ ] Other: ______

C6. If the tool said "high risk", what should happen?
- [ ] Tell the mother to go to the PHC
- [ ] I inform the ANM
- [ ] I inform the doctor by phone
- [ ] Someone comes to the home
- [ ] Nothing — I am not responsible
- [ ] Other: ______

C7. Would you use it if it added to your existing paperwork?
[ ] Yes [ ] Only if it replaces something [ ] No

---

## Section D — Practical constraints (5)

D1. Network coverage in your area: [ ] Good [ ] Patchy [ ] None

D2. Would a tool need to work offline? [ ] Yes [ ] No [ ] Prefer offline

D3. Can you type in English? [ ] Yes [ ] A little [ ] No
Can you read Kannada/Hindi? [ ] Yes [ ] A little [ ] No

*Design implication: the UI must be icon-led and audio-guided if literacy is low.*

D4. How are you paid/incentivised? ______

D5. Would using a new tool require permission from a supervisor?
[ ] Yes [ ] No [ ] Don't know

---

## Section E — Open (3)

E1. What would make this tool genuinely useful to you?
______________________________________________

E2. What would make you stop using it?
______________________________________________

E3. What should we never ask a mother in front of her family?
______________________________________________

---

## Analysis plan

- Frequencies; stratify by cadre (ASHA vs ANM vs AWW) and urban/rural.
- Map the **referral pathway** they describe against the official one; the gap is
  the design opportunity.
- Extract design constraints into a one-page "field requirements" sheet:
  offline-first, <10 min, icon-led, audio prompts, private-moment scheduling,
  supervisor buy-in, no added paperwork.
- Identify 3–5 workers who could become co-design partners for the UI.

## What would change our design

| Finding | Design change |
|---------|--------------|
| Most visits have family present | Tool must support a "private moment" mode and never display results on screen |
| No network | On-device inference, deferred sync |
| Low literacy | Audio-first UI, no text entry |
| No referral capacity | Tool must include a warm handoff (call/text to ANM) not just a score |
| Fear of labelling | Neutral framing ("mother's wellbeing check"), no diagnostic words on screen |
