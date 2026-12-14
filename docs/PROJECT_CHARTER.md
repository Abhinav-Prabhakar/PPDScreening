# Project Charter — Perinatal Depression Screening

**Status:** living document
**Last updated:** 2026-12-14

---

## 1. Mission

Build and rigorously evaluate a multimodal decision-support system that helps
Indian clinicians identify postpartum depression earlier and more equitably than
current practice — without diagnosing, without replacing clinical judgement, and
without requiring a tertiary hospital.

The research contribution is **not** "four models fused". It is evidence about
which signals carry incremental clinical information in Indian postpartum women,
under realistic missing-data and workflow constraints, and whether that
information improves screening over validated questionnaires alone.

---

## 2. The problem, stated precisely

Postpartum depression affects roughly one in five mothers in India by most
estimates, yet:

- routine screening is inconsistent, and where it exists it is often a single
  verbal question;
- tertiary psychiatric hospitals see mostly severe cases, so mild and moderate
  depression is invisible to the system that would study it;
- validated tools exist (EPDS, PHQ-9) but are inconsistently used, inconsistently
  translated, and inconsistently followed by referral;
- there is no published, clinically validated voice or video screening system for
  PPD in Indian languages.

The gap is not a lack of models. It is a lack of **representative data,
defensible labels, and evidence of incremental clinical value**.

---

## 3. What we are building

A clinician-in-the-loop screening support tool with four optional inputs:

1. **Clinical/tabular** — obstetric history, prior psychiatric history,
   psychosocial risk factors, validated questionnaire scores.
2. **Audio** — a short structured speech sample, analysed for acoustic and
   linguistic markers.
3. **Text** — transcribed responses, analysed for content and expression.
4. **Video** — optional facial behaviour and movement features. **Not in v1**;
   a pre-registered v2 ablation that must prove incremental value.

The output is a risk estimate with:
- a calibrated probability and an uncertainty statement;
- the modalities that contributed and those missing;
- a plain-language explanation of the top factors;
- a suggested next step (routine / clinician review / urgent);
- an explicit statement of what the model cannot tell you.

The clinician decides. The system never diagnoses, never reassures, and never
handles a suicidal disclosure without a human pathway.

---

## 4. What we are explicitly not building

| Not this | Why |
|----------|-----|
| An autonomous diagnostic tool | No regulatory pathway, no evidence base, unsafe |
| A consumer app that tells a mother her score | Risk of harm, no clinical backup |
| A chatbot therapist | Different product, different evidence requirements |
| A replacement for EPDS/PHQ-9 | Questionnaires are cheap, validated, and trusted; we augment them |
| A video-first system | Video is the most intrusive and least proven modality; it must earn its place |
| A "4-modality transformer" as the contribution | Architecture is not the novelty; clinical evidence is |

---

## 5. Design principles

1. **Clinical authority is non-negotiable.** The clinician sees the evidence, not
   just the score. The system's job is to make a good clinician faster and a
   rushed clinician harder to fool.
2. **No diagnosis, no reassurance.** Low risk ≠ well. The tool must never be used
   to rule out.
3. **Graceful degradation.** Any subset of modalities must produce a usable
   output with honest confidence. A missing video must not break the system.
4. **Abstention is a feature.** "I don't have enough information, refer for
   assessment" is a valid and often correct output.
5. **Labels before models.** No modelling until the reference standard, severity
   bands, blinding, and adjudication are written down.
6. **Language-first.** Kannada and Hindi are first-class, not translations added
   later. Code-switching is the norm, not an edge case.
7. **Privacy by design.** Audio and video are identifiable. On-device or
   in-country processing; minimum retention; no WhatsApp; no cloud sync by
   default.
8. **Safety is a pathway, not a classifier.** A suicide disclosure triggers a
   human protocol, independent of any model output.
9. **Report what does not work.** Negative and null results are part of the
   contribution.
10. **No synthetic-data claims.** Synthetic data develops the pipeline; it never
    validates the clinical claim.

---

## 6. Scope for the first 12 months

**In scope**
- Systematic literature review and gap analysis.
- Clinical protocol and labelling manual.
- Ethics submissions at 2–4 sites.
- Pilot data collection (n≈120–150) to test feasibility, recording quality and
  the mild/moderate case mix.
- Public-dataset pipeline development (DAIC-WOZ / E-DAIC) for audio, video, text.
- Clinical-only baseline model.
- A written pre-registration of the primary analysis.

**Out of scope (first 12 months)**
- A validated clinical product.
- Regulatory clearance.
- A prospective randomised trial.
- Deployment at scale.
- Claims of diagnostic accuracy in the Indian population.

---

## 7. Team and responsibilities

| Role | Person | Owns |
|------|--------|------|
| Principal investigator (clinical) | Professor (TBD) | Protocol, IEC, clinical partnerships, supervision |
| Clinical lead | Nisha | Clinical protocol, labelling, site relationships |
| Data & recruitment | Navami | Recruitment, data collection, consent, site logistics |
| ML & engineering | Abhinav | Pipelines, models, evaluation, infrastructure |
| Clinical advisors | Psychiatrist(s), obstetrician(s) | Reference standard, safety pathway, interpretation |

*Every deliverable has one named owner. Shared ownership means no ownership.*

---

## 8. Success criteria

**At 6 months**
- Literature matrix with ≥60 papers.
- Labelling manual signed off by ≥2 psychiatrists.
- IEC submission at ≥1 site.
- Reproducible clinical-only baseline on real or public data.
- Pilot protocol translated and piloted with 3 healthy volunteers.

**At 12 months**
- Pilot completed with ≥120 participants, ≥70% usable recordings and ≥20% in
  the mild band.
- Audio and text pipelines benchmarked on public data.
- A pre-registered primary analysis for the main study.
- One manuscript submitted (feasibility/protocol or methods).
- A clear go/no-go decision on video.

**At 24 months**
- Main study data collection complete or underway at ≥2 sites.
- External validation on at least one held-out site.
- A paper reporting incremental value of each modality over questionnaire-only.

---

## 9. Risks and mitigations

| Risk | Likelihood | Impact | Mitigation |
|------|-----------|--------|------------|
| Ethics approval delayed >6 months | High | High | Start with public-data work; submit early; parallel sites; low-risk pilot amendment |
| Only severe cases recruited | High | High | Recruit at obstetric/immunisation/community sites, not psychiatry |
| Too few participants for multimodal ML | High | High | Clinical-only + audio as primary; video optional; pre-register realistic n |
| Labels unreliable | Medium | High | Labelling workshop, blinded assessment, IRR target, adjudication |
| Model learns fatigue not depression | High | Medium | Confounder-aware design, ablation, sleep measures, stress tests |
| Video refused or unusable | High | Medium | Video optional; audio-only fallback; report refusal rate |
| Team bandwidth | Medium | High | Ruthless scope; one primary contribution; no scope creep |
| Overclaiming in papers | Medium | High | TRIPOD+AI, explicit limitations, external validation before strong claims |

---

## 10. Decision log

| Date | Decision | Rationale | Owner |
|------|----------|-----------|-------|
| 2026-12-14 | Reference standard will be clinical diagnosis, not EPDS | EPDS as both input and target is circular | Clinical lead (proposed) |
| 2026-12-14 | Video is optional and must prove incremental value | Ethical cost and weak evidence | ML lead (proposed) |
| 2026-12-14 | No model development before labelling manual | Avoids unfalsifiable target | Team (proposed) |

*Add decisions as they are made. A decision without a date and owner is a wish.*
