# Ethics & Regulatory Reference — Multimodal PPD Screening (India)

**Scope:** postpartum A/V + clinical data; model development; hospital partners incl. NIMHANS, Bengaluru. **Dec 2026.** `[VERIFY]` = `[VERIFY CURRENT STATUS]`.

**Bottom line:** one DHR-registered IEC approval per site (or one Single EC under ICMR 2026), not CDSCO — provided no output reaches a participant or clinician and nothing is marketed. DPDP duties start 13 May 2027; SPDI and ICMR bind today. The critical path is the DSA and safety SOP, not the EC.

---

## 1. Approval pathway

- **Legal basis.** ICMR 2017 guidelines §4.0.4: **all** health research — behavioural, epidemiological, implementation — needs EC review **before** conduct [1]. No 2023 addendum exists; the 2023 instrument is separate ICMR AI guidance [2], and the pathway-changer is the **2026 Single Ethics Review** guidance [3].
- **Which EC.** Must be on **DHR/NECRBHR via NAITIK** (NDCT r.17; mandatory 15.09.2019; provisional 2 yrs, final 5) [4]; CDSCO registration is separate [5].
- **Quorum.** 7–15 members, ~50% non-affiliated, one lay and one woman; quorum ≥5 with medical, non-medical and one non-affiliated member (ICMR §4.3) [1].
- **Documents.** Protocol; PIS/ICF in English and every recruitment language; assent; CVs + GCP; COI; DMP; A/V SOP; DSA; safety SOP; compensation statement; recruitment material; scale licences; budget — ICMR Common Forms and Table 2 of [2] suffice as a skeleton.
- **Timelines.** No statutory clock. Expedited 2–6 weeks; full board 6–12 weeks **per cycle**, 2–3 cycles normal; public-hospital mean ≈61 days [6]; EC registration median 74 days [5]. Plan **4–6 months to first participant**.
- **Student vs industry.** Faculty PI, student co-I. No sponsor means no indemnity — the institution carries research harm, and ECs probe it; expect scrutiny of supervision, COI and ownership. **Fix IP, authorship and ownership at submission**; declare commercial intent.
- **Foreign collaborator or funding** → **HMSC clearance via BioRRAP before initiation** [7]; adds months.
- Approval is annual and site-specific; amendments need prior approval.

## 2. Does the AI tool need CDSCO approval?

- **MDSW is a device.** MDR 2017 covers medical-purpose software [8]; CDSCO's MDSW guidance (21 July 2026) classifies standalone software **in its own right, Class A–D**, higher class winning [9]. Decision support for a serious condition ≈ **Class C**.
- **Triggers are manufacture-for-sale, import, distribution and clinical investigation — not coding.** A prototype neither distributed nor guiding care needs no licence. Output that reaches a clinician or mother and changes management is a **clinical investigation**: MD-22 → MD-23 plus EC (r.49–52) [8].
- **r.51(3) covers academic study on a *licensed* device**, EC-approved, no licensing use of data [8]. A prototype does not fit; there is **no "research use only" exemption**.
- **Test:** (1) medical intended-use claim? (2) output alters care? (3) sold or imported? Yes to (1) only → IEC-only, documented. Yes to (2) → CDSCO before enrolling; get a written classification opinion `[VERIFY]`.
- **Device-grade AI dossier** for any claim: data sources, Indian validation, bias/explainability, Algorithm Change Protocol, drift, SBOM, version traceability [9] — doubles as IEC documents and model card.

## 3. Data protection (DPDP 2023 + Rules 2025)

- **Status.** Act 2023; **Rules 2025** as G.S.R. 846(E), 13 Nov 2025. Phases: definitions and Board 13 Nov 2025; consent-manager 13 Nov 2026; **core duties 13 May 2027** [10][11]. Board constituted but **not functional** `[VERIFY]`. What binds today is **SPDI Rules 2011**, ICMR and the hospital contract; SPDI ends when s.43A is omitted on 13 May 2027 (DPDP s.44(2)) `[VERIFY]`.
- **No sensitive-data category.** Personal data is defined by identifiability only (s.2(t)); there is **no equivalent of SPDI's "sensitive personal data"**. Sensitivity reaches you via Significant Data Fiduciary (SDF) designation (s.10), penalties and sectoral rules — so **the consent form must carry the burden, not the statute**.
- **Consent.** s.6: free, specific, informed, unconditional, unambiguous, affirmative, necessary; s.5 notice; s.6(4) withdrawal with **comparable ease**; s.8(7) erasure. Bundling invalid (s.6(2)) → **separate consent per use**. The Consent Manager (r.4, live 13 Nov 2026 [11]) is optional; a versioned e-consent SOP with audit trail suffices.
- **Minimise and retain.** Protocol-listed data only; video captures the infant as a **second data subject**. Third Schedule retention excludes hospitals, so set purpose-based periods (raw A/V 3 years post-publication, consent forms 10 years) and certify destruction.
- **Breach.** Rule 7: principals **without delay**, Board in detail **≤72 h**; Rule 6 baseline — encryption, access control, logs, backups [10]. CERT-In's 6-hour rule also applies.
- **Cross-border.** s.16 negative list, Rule 15 orders; **no localisation mandate** [10] — but DSAs, ABDM policy (2020) and ECs usually require India-only storage [12].
- **Children.** Under 18 (s.2(f)); s.9(1) verifiable parental consent; s.9(3) no tracking. Fourth Schedule Part A exempts clinical establishments only for **"provision of health services to the child"** — research is not covered `[VERIFY]`, so married 17-year-olds need parental consent that may be unsafe or impossible. **The biggest legal uncertainty here.**
- **Research exemption is narrow.** s.17(2)(b) + Rule 16 + Second Schedule apply only where no decision is specific to a data principal [10]; a flag arguably is one. Don't build on it.

## 4. Consent for audio and video

- **Capacity.** PPD ≠ incapacity; presume and document. **MHCA 2017 s.99** requires Nominated Representative consent **plus State Authority permission** where she cannot consent freely [13]. Recruit outpatients.
- **Coercion.** A trained non-clinical researcher takes consent, never the treating doctor; refusal won't affect care; travel reimbursement only; private room; no family unless she asks. **No spousal consent** — for an adult woman it is neither required nor ethical, and it silences IPV disclosure. Ask her alone.
- **Granular ticks:** audio; video; training; validation; publication of de-identified clips; teaching. Voice and face stay identifiable — pseudonymisation ≠ anonymisation. Never promise anonymity.
- **Withdrawal:** anytime; raw files deleted ≤30 days; excluded from future training; retrain on request; say plainly what cannot be undone. **Secondary use** — future research, commercial licensing, named collaborators — needs its own consent (ICMR §3.3; AI §1.4) [1][2].
- **Clauses** (translate, back-translate):
  - "We will record your voice and video. Your face and voice can identify you even without your name. We will not put the recordings on the internet."
  - "You can say no to recording and still take part. This is research: the app cannot diagnose you and will not change your treatment."
  - "If you withdraw, we delete your recordings within 30 days unless they are already in a trained model; we then stop using them and tell you what cannot be undone."
  - "If you tell us someone is hurting you at home, we will not inform the police without your permission — unless the law requires us to protect a child."

## 5. Vulnerable populations

- **Perinatal women** are an ICMR-listed vulnerable group: justify inclusion, document safeguards, minute it (§6.1–6.2) [1].
- **IPV.** Do not force disclosure; use **LIVES** [14]. WHO advises **against mandatory police reporting of adult IPV**; India has no general adult duty. But **POCSO s.19** makes child sexual abuse reporting mandatory for any person (s.21: up to 6 months) [15], JJ Act adds duties. State it in the form.
- **Adolescents.** Under 18 = child, married or not. ICMR *Children* 2017: written **assent** 12–18 plus guardian consent; EC may **waive parental consent** for low-risk confidential research (§6.9) [16]. Exclude <18 from Phase 1 or run a sub-study — never husband-as-guardian.
- **Literacy and language.** Impartial literate **witness, not a relative or research staff**, throughout; thumb impression acceptable; witness signs and dates; record the language (§5.3.6, §5.4.3–5.4.5) [1]. Teach-back beats a signature. Kannada, Tamil, Telugu, Hindi, Urdu; back-translate; EC approves each; local validation before naming EPDS/PHQ-9.
- **Therapeutic misconception.** Research, not treatment; no individual benefit; standard care continues. ICMR AI §4.2 requires separating human and technology roles and disclosing error [2].

## 6. Safety and escalation

**Principle:** the research team owns the *response*, the hospital owns the *care*. No visit ends with an unmet need or an undocumented handover.

| Trigger | First action | Time | Owner | Record |
|---|---|---|---|---|
| Imminent danger: intent with plan/means, psychosis, severe IPV, infant at risk | Do not leave her; 112 / escort to emergency; psychiatry review | **0–2 h** | Counsellor → site PI → duty psychiatrist | Safety Encounter Note; incident log |
| Suicidal ideation, no plan | Risk assessment; safety plan; same-day psychiatry or Tele-MANAS; 48–72 h callback | **≤24 h** | Site PI | Safety note; referral slip |
| Positive screen (EPDS ≥13, or ≥10 with impairment) | Warm handover to OBGYN/psychiatry; written referral | **≤72 h** | Counsellor | Referral log |
| IPV disclosure | Private space; LIVES; safety plan; 181; One Stop Centre; police only with consent, unless a child is at risk | Immediate; referral **≤24 h** | Counsellor + social worker | **Separate locked clinical file** — not the dataset |
| Infant concern | Paediatric review; if abuse → POCSO s.19 report to SJPU/police; 1098; CWC | Same day | Site PI + child-protection lead | Incident report |
| Data breach | Contain; notify PI, DPO, participants; Board ≤72 h (2027); CERT-In 6 h | 24 h internal | DPO | Breach register |
| SAE | Notify IEC Chair | 24 h fatal/life-threatening; 7 days otherwise `[confirm SOP]` | PI | SAE form |

- **Print on every form and ID card:** Tele-MANAS **14416 / 1800-89-14416** (24×7, 20 languages; NIMHANS is a regional coordinating centre) [17][18]; **181**; **1098**; **112**. **Not KIRAN** — merged into Tele-MANAS on 15.02.2024 and phased out [19].
- **Tier 2:** district **DMHP psychiatrist** (Karnataka directory: raah.nimhans.ac.in); partner psychiatry is Tier 1 [20].
- **Suicide is not a police matter.** MHCA s.115: an attempt is presumed to be under severe stress and the person **shall not be tried or punished** [13]. Call psychiatry.
- **Roles and records:** PI, Site PI, counsellor, on-call psychiatrist, social worker, DPO, IEC Chair — named in the SOP. The Safety Encounter Note stays in the clinical file; only aggregate counts enter the dataset.

## 7. Incidental findings and duty of care

- **Three questions:** actionable now; about her or a third party (infant, another patient in frame); did she consent to be told? Default: tell her, offer referral, document — never the family. Blur faces, mute bystanders, stop when another patient enters; delete and log third-party data.
- **High-risk flags.** Until validated, a flag is a **research signal, not a diagnosis**. Phase 1: no output to clinician or participant. Later, a clinician confirms and acts (human-in-the-loop, ICMR AI §1.5) with the action protocol written **before** go-live [2].
- **Responsibility.** PI for conduct, clinician for care, developer for design defects; ICMR AI §1.5 allocates by cause — functional flaw → designer, defective implementation → end-user [2]. Put it in the DSA; a student is not shielded.

## 8. Data governance for a multi-site student project

- **Roles and DSA.** Hospital is Data Fiduciary for clinical data; the university is Fiduciary or Processor depending on who sets purpose and means — DPDP has **no joint-controller concept**, so allocate by contract. The DSA must cover permitted uses; no re-identification; retention and deletion; breach clocks; publication and authorship; IP/licensing; audit; sub-processors; destruction on exit. Hospital legal reviews it — the IEC will ask.
- **Tiered de-identification.** Voice is a strong identifier: short clips are re-identifiable by speaker models after pitch shifting, and face blurring fails on gait. **L0** raw A/V, hospital-only; **L1** pseudonymised, key at hospital; **L2** de-identified for training; **L3** aggregates. For n<50, no A/V release.
- **Architecture.** Hospital NAS or India-region object storage, SSE-KMS with **hospital-held keys**, no public buckets; else a locked-room workstation. Training on India-region spot GPU, **L2 only**, ephemeral — no raw A/V in notebooks, no Colab or Drive for identifiable data. Managed Postgres, self-hosted MLflow.
- **Access, vendors, cost.** Three roles (steward, ML engineer, clinical reviewer), MFA, no shared accounts, query-only views, quarterly review, immutable logs ≥ project + 3 years. Encrypted drive and chain of custody; hospital MDM tablets that auto-upload and wipe. Vendor DPAs with DPDP clauses, India region, no training on your data. ₹15–40k/month for 2–5 TB plus spot GPU, or ₹3–4 lakh on-prem.
- **Weights are not "not personal data".** They leak training samples: treat checkpoints as sensitive, test for membership inference, publish the model card not the weights.

## 9. Publication ethics

- **Authorship.** ICMJE four criteria via ICMR §3.5.1; no gift or ghost authorship; agree at initiation; student first author on a thesis; contributorship and COI statements naming commercial intent [1].
- **Registration.** CTRI takes all study types including observational, **prospectively only**, EC approval uploaded, ~10 working days, free [21]. Not statutorily mandatory for observational work, but WHO says "when in doubt, register" and journals require it. **Register.**
- **Reporting.** TRIPOD+AI, DECIDE-AI, STARD-AI; CONSORT-AI/SPIRIT-AI for trials. Report calibration and subgroup performance, not just AUROC. Data availability must match consent — "de-identified features under DSA", never "raw A/V on request".
- **ICMR RIPE 2019** governs misconduct and image manipulation; cite it in the undertaking [22].

## 10. Pre-IEC checklist

1. Protocol v1.0 — objectives, endpoints, sample size, inclusion/exclusion, analysis, limitations.
2. PIS + ICF in all languages, back-translated, with separate A/V and re-use ticks.
3. Assent form (12–18), guardian consent, note on the married-minor position.
4. Witness script, thumb impression, recruitment flyer avoiding coercion.
5. CVs, GCP certificates, COI declarations, supervisor and HoD undertaking.
6. Data Management Plan — flow, tiers, storage, access, retention, destruction.
7. A/V SOP — device, consent capture, transfer, encryption, deletion.
8. DSA/MoU per hospital, legal-reviewed.
9. Safety SOP with named on-call clinician, phone tree, EPDS/PHQ-9/C-SSRS licences and validation.
10. Referral directory — 14416, DMHP psychiatrist, 181, 1098, 112.
11. Compensation/research-harm plan and institutional indemnity confirmation.
12. Model plan — datasets, metrics, subgroups, drift, model card.
13. Device classification memo, counsel-signed; DPDP note on roles, basis, notice, retention, breach.
14. IP/publication agreement, CTRI plan, IEC form, fee, cover letter, version table.
15. Budget — devices, cloud, counselling, translation, audit.
16. Monitoring plan — consent-audit %, double-entry %, monthly IEC report.

---

## Implications for our project

- **Collect nothing before approval.** ICMR §4.0.4 has no retrospective route; early recordings are unusable and reportable.
- **Make Phase 1 silent.** No output to clinician or mother = no clinical investigation = IEC-only. Write the intended-use and classification memos first.
- **Drop adolescent mothers from Phase 1.** The child-consent collision and married-minor guardian problem are unresolved; a later sub-study is cleaner.
- **One lead EC, not four.** ICMR 2026 Single Ethics Review, c-PI plus site PIs; confirm NAITIK. Saves 3–4 months.
- **Budget the DSA, not just the EC.** Hospital legal review, India-only storage and named stewards are the real critical path.
- **Design for voice re-identification.** Tiered de-identification, no A/V release, no vendor training, membership-inference testing.
- **Treat the safety SOP as a clinical document.** Named psychiatrist, printed numbers, clocks, separate locked file, monthly audit.
- **Assume full DPDP from 13 May 2027** — build notice, granular consent, erasure and 72 h breach now. And **no KIRAN** on any form: a dead number is what an EC catches.

## 90-day pre-ethics action plan

| Days | Deliverable | Owner |
|---|---|---|
| 1–15 | Freeze protocol v0.9; intended-use/classification memo; adolescent decision; name faculty PI; shortlist 2 sites, check NAITIK | PI + student |
| 16–30 | PIS/ICF; Kannada/Tamil/Telugu translation + back-translation; DSA, safety SOP, referral directory; scale validation | Student + translator + clinician |
| 31–45 | Red-team review (clinician, lawyer, advocate); mock EC panel; fix protocol and consent; storage plan; budget | Whole team |
| 46–60 | Submit to scientific committee and IEC; open DSA; CDSCO opinion if needed; HMSC if foreign collaborators | PI |
| 61–75 | Answer EC queries; train staff; buy encrypted devices; finalise DMP and access matrix | PI + steward |
| 76–90 | Approval, CTRI, training, 5-participant pilot with 100% consent audit, go/no-go | PI |

**Do not** test the script on patients; use staff role-play.

---

## Sources

1. ICMR, ethics guidelines (2017) — https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/ICMR_Ethical_Guidelines_2017.pdf
2. ICMR, AI guidelines (2023) — https://www.icmr.gov.in/icmrobject/uploads/Guidelines/1724842648_ethical_guidelines_application_artificial_intelligence_biomed_rsrch_2023.pdf
3. ICMR, single ethics review (2026) — https://www.icmr.gov.in/icmrobject/uploads/Guidelines/1779363003_operationalguidelinesforsingleethicsreviewofmulticentreresearchinindia-addendumtoicmrnationalethicalguidelines.pdf
4. DHR, NECRBHR (2026) — https://dhr.gov.in/national-ethics-committee-registry-biomedical-and-health-research-necrbhr
5. Perspect Clin Res (2025) — https://journals.lww.com/picp/fulltext/2025/07000/status_of_registration,_re_registration,_and.8.aspx
6. J Neonatal Surg (2025) — https://jneonatalsurg.com/index.php/jns/article/download/2987/3303/15688
7. ICMR, HMSC (2026) — https://www.icmr.gov.in/health-ministry-s-screening-committee-hmsc
8. CDSCO, MDR (2017) — https://cdsco.gov.in/opencms/resources/UploadCDSCOWeb/2022/m_device/Medical%20Devices%20Rules%2C%202017.pdf
9. CDSCO, MDSW guidance (2026) — https://www.cdsco.gov.in/opencms/export/sites/CDSCO_WEB/Pdf-documents/Guidance-document-on-Medical-Device-Software-under-MDR-2017.pdf
10. MeitY, DPDP (2025) — https://www.meity.gov.in/static/uploads/2025/11/53450e6e5dc0bfa85ebd78686cadad39.pdf
11. PIB, consent manager (2026) — https://www.pib.gov.in/PressReleasePage.aspx?PRID=2336151
12. NHA, health data policy (2020) — https://abdm.gov.in/static/media/health_management_policy_bac9429a79.80f74bc3e039c00acd4f.pdf
13. Mental Healthcare Act (2017) — https://egazette.gov.in/WriteReadData/2017/175248.pdf
14. WHO, IPV guidelines (2013) — https://www.who.int/publications/i/item/9789241548595
15. POCSO Act (2012) — https://www.indiacode.nic.in/bitstream/123456789/2079/1/AA2012-32.pdf
16. ICMR, children (2017) — https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/National_Ethical_Guidelines_for_BioMedical_Research_Involving_Children_0.pdf
17. MoHFW, Tele-MANAS (2026) — https://telemanas.mohfw.gov.in/about/tele-manas
18. Lok Sabha USQ 4827 (2026) — https://sansad.in/getFile/loksabhaquestions/annex/187/AU4827_jn5k0I.pdf
19. Rajya Sabha USQ 2517 (2024) — https://sansad.in/getFile/annex/266/AU2517_IEkJZF.pdf
20. NIMHANS RAAH (2026) — https://raah.nimhans.ac.in/mentalHealthService
21. CTRI FAQ (2026) — https://ctri.nic.in/Clinicaltrials/faq.php
22. ICMR RIPE (2019) — https://www.icmr.gov.in/icmrobject/uploads/Guidelines/1724844182_icmr_pripe2019.pdf
