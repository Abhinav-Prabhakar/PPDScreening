# Prior Art, Products and Patents: Multimodal PPD Screening

**14 December 2026.** Sources: company sites, FDA 510(k) database, Google Patents, PubMed/PMC, government releases, trade press. Marketing is labelled; unread primary documents are flagged.

## Bottom line

1. **No voice-biomarker product has FDA clearance or a CE mark for depression.** None holds authorisation for any mental-health indication ([FDA 510(k) database, 2026](https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm)). **Kintsugi**, the category flagship, shut down on 11 February 2026 after four years of De Novo pre-submission and ~$30M raised, then open-sourced its models ([Behavioral Health Business, 2026](https://bhbusiness.com/2026/02/11/mental-health-voice-biomarker-kintsugi-closes-makes-all-technology-and-research-public/)).
2. **The only FDA-cleared PPD product treats; it does not detect.** Curio's MamaLift Plus (K223515, cleared 22 April 2024) is a prescription digital therapeutic ([FDA, 2024](https://www.accessdata.fda.gov/cdrh_docs/pdf22/K223515.pdf)). Detection remains unregulated questionnaire territory.
3. **"Multimodal PPD detection" is no longer novel.** Two peer-reviewed systems exist, US and China, 2026. The open gap is Indian-language, ASHA-collected, postnatal audio — and the acoustic channel is the weak one: Videra's ablation scored audio-only AUC 0.717 against text-only 0.860 ([Griffin et al., 2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13422260)).

## 1. Voice-biomarker companies

**Kintsugi (Berkeley) — defunct, open-sourced.** Claimed depression and anxiety from 20 seconds of speech at ~80% accuracy against clinician assessment (CEO to Axios, 2022), sold as an API to payers. Peer-reviewed: *Annals of Family Medicine* 2025 — 71.3% sensitivity, 73.5% specificity for moderate-to-severe depression against PHQ-9 [via secondary coverage; paper not read]. No clearance after four years of FDA pre-submission and ~$16M reportedly spent, never filed ([secondary reporting, 2026](https://aidatanews.com/a-depression-detecting-ai-startup-burned-through-30-million-chasing-fda-clearance-then-it-gave-the-technology-away) — low-authority, indicative). Its sole filing, US20200152304A1, covers voice journaling, not detection ([2020](https://patents.google.com/patent/US20200152304A1/en)) — which is why open-sourcing was clean.

**Ellipsis Health (San Francisco) — strongest IP.** Best real-world evidence in the category: JMIR AI 2025 with Highmark — 2,007 case-management calls, concordance 0.54, MAE 4.06 on PHQ-8, AUROC 0.79–0.83 ([2025](https://ai.jmir.org/2025/1/e69149)). CCC 0.54 is moderate agreement, not diagnostic accuracy. No clearance; "FDA trials" is industry commentary [UNVERIFIED]. It has since pivoted to an AI care agent: screening alone did not sell. ~$71M raised, including $45M in June 2025 ([CB Insights, 2026](https://www.cbinsights.com/company/ellipsis-health/financials)). Holds the blocking patent cluster.

**Sonde Health (Boston).** A "mental fitness" score from 30 seconds of voice, embedded in Qualcomm chipsets and wearables; trained on >1M recordings from >80,000 people, including Indian hospital data (white paper, [sondehealth.com](https://www.sondehealth.com/)). Peer-reviewed in *Frontiers in Psychiatry* 2024. Explicitly **"not a diagnostic device"** (CEO, Axios 2022) — the honest position to copy.

**Canary Speech / Vocalis.** Canary does ambient voice analysis for cognitive and behavioural conditions; US11756693B2 claims "medical assessment based on voice" broadly ([2023](https://patents.google.com/patent/US11756693B2/en)). Vocalis has no depression clearance or perinatal validation [UNVERIFIED].

**Synthesis:** published science, venture capital, zero clearances. Every credible player either says "not a diagnostic" or is dead.

## 2. Landscape

| Player | Type | Modalities | Evidence level | India presence | Notes |
|---|---|---|---|---|---|
| **Kintsugi** | Voice screening API | Speech acoustics | Ann Fam Med 2025; no clearance | None | Shut Feb 2026; open-sourced; $30M raised |
| **Ellipsis Health** | Voice screening → care agent | Speech (acoustic + NLP) | JMIR AI 2025, n=2,007; no clearance | None | Strongest patent cluster; ~$71M raised |
| **Sonde Health** | SDK / "mental fitness" score | 30 s voice | Front Psychiatry 2024; non-diagnostic | Indian hospital data in training set | Chipsets and wearables |
| **Canary Speech** | Ambient voice biomarkers | Speech | No mental-health clearance | None found | US11756693B2 |
| **Curio MamaLift Plus** | Prescription digital therapeutic | App CBT/BAT/IPT/DBT | **FDA K223515**; RCT n=141 | None | Treatment only, ages 22+, adjunct |
| **Canopie** | Prevention / coaching | Self-report intake + audio | RCT g≈0.68 (company-reported) | None | $3.7M seed; acquired Jun 2026 |
| **Mahmee** | Care coordination | Human + remote monitoring | No PPD validation | None | ~$15.7M raised ([CB Insights, 2026](https://www.cbinsights.com/company/mahmee/financials)) |
| **Maven** | Virtual clinic | Telehealth | Not PPD-specific | None | $1.7B valuation (2024) |
| **PSI** | Helpline + guidance | Phone, EPDS ≥10 | Guideline body | None | Free; no data collection |
| **Peanut / Expectful** | Social network / meditation | Peer rooms; audio | None / weak | None | Expectful acquired 2023, app shut 2025 |
| **Wysa** | AI CBT chatbot | Text chat | Adult evidence; no perinatal module | **Yes** (origin) | ~$30M raised |
| **YourDOST / Amaha / MindPeers / Practo** | Therapy or teleconsult marketplaces | Text, video, in-person | Service data only | **Yes** | No perinatal product |
| **Lissun** | Therapy + child development | Human-led, some AI | Service data only | **Yes** | ₹48 Cr Series A 2026; pivoted to child care |
| **SHELY Health** | EPDS web tool | Self-report questionnaire | Instrument validated; no model | **Yes** (Chennai, 2025) | No triage |
| **VivaMama** | Postpartum wellness app | Self-report + "VivaScore" | None published [UNVERIFIED] | **Yes** | Marketing-stage |
| **NIMHANS (Lotlikar et al.)** | Research: digital self-report | PHQ-9 / GAD-7 | Feasibility, n=234 (2025) | **Yes** | Multilingual; urban clinics |
| **Sangath** | NGO task-sharing | Human, ASHA-delivered THPP | Trial-backed (SHARE, EMPOWER) | **Yes** | 1,001 ASHAs trained; no algorithm |

**Pattern:** global apps support or treat; Indian platforms do adult therapy. Nobody does perinatal screening *with triage*, and nobody here does it with voice.

## 3. Screening, digitised: the actual standard of care

ACOG Clinical Practice Guideline No. 4 (June 2023) recommends validated-instrument screening for depression and anxiety at the initial prenatal visit, later in pregnancy and postpartum; it endorses no algorithm or vendor ([ACOG, 2023](https://www.acog.org/clinical/clinical-guidance/clinical-practice-guideline/articles/2023/06/screening-and-diagnosis-of-mental-health-conditions-during-pregnancy-and-postpartum)). EPDS is that instrument: an Indian meta-analysis (7 studies, 1,003 women) found pooled sensitivity 88.9% and specificity 93.4% at ≥13 (BMC Psychiatry, 2021); PSI screens at ≥10. The instrument is good; administration fails.

WHO's mhGAP-IG v2.0 is the LMIC standard, digitised as e-mhGAP-IG. A 2025 cluster RCT in Nepal and Nigeria found Nigerian clinicians using the app detected 88% of cases against 33% on paper, while in Nepal it reached 1 in 10 eligible patients and detection did not improve ([JAMA Network Open, 2025](https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2834371)). **Same software, opposite result.** Workflow, not accuracy, determines impact.

India has no national perinatal mental-health policy and no FOGSI maternal mental-health guideline (Cambridge Prisms, 2025). Yet Tamil Nadu has embedded EPDS in its PICME portal and is training ~12,000 village health nurses to ask the ten questions in Tamil ([The Hindu, 2026](https://www.thehindu.com/news/national/tamil-nadu/initiative-to-strengthen-perinatal-mental-healthcare-to-be-piloted-in-villupuram-district/article71657511.ece)). Tele-MANAS (14416), the national backbone, runs 53 cells across all states and UTs with ~49.5 lakh calls by December 2026, but has no perinatal routing ([PIB, 2026](https://pib.gov.in/newsite/erelcontent.aspx?relid=296084)).

**The gap:** the instrument is digitised; the judgement is not. Someone must still decide, in a six-minute home visit, in a language the model never saw, whether this mother needs escalation today.

## 4. Patents

Queries: "postpartum depression detection", "voice biomarker depression", "multimodal mental health assessment", "perinatal depression screening", plus assignees. Scope is title/abstract-level for entries marked †; full claim text was blocked by rate-limiting, so read those as inferred.

| # | Number | Assignee | Priority | Scope |
|---|---|---|---|---|
| 1 | US20200152304A1 | Kintsugi Mindful Wellness | 2018 | Voice journaling, not detection |
| 2 | US10748644B2 | Ellipsis Health | 2018 | Speech-based assessment via weighted models |
| 3–5 | US11120895B2 · US11942194B2 · US12230369B2 | Ellipsis Health | 2018 | Same family, variants † |
| 6 | US12505854B2 | Ellipsis Health | 2019 | Acoustic **and** NLP mental-health prediction (granted 23 Dec 2025) |
| 7 | US20240136031A1 | Sonde Health | 2016 | Cued voice-assessment activation and scoring |
| 8 | US11756693B2 | Canary Speech | 2017 | Medical assessment from voice |
| 9 | US20240374187A1 | Wonder Technologies (SG) | 2022 | Multi-modal voice mental-health assessment |
| 10 | US20210375468A1 | Cornell University | 2020 | EHR + ML **PPD risk score**; abandoned |
| 11 | US12383179B2 | Carnegie Mellon | 2018 | Detecting health risks and triggering treatment |
| 12 | US11195625B2 | Ginger.io | 2012 | Depression modelling from passive data |
| 13 | EP4069058C0 | **CognitiveCare India Labs LLP** | 2019 | MIHIC maternal/infant insights; Indian assignee |
| 14 | US20230411008A1 | Virufy | 2022 | Mobile voice AI, disease detection |

Ellipsis holds the blocking cluster: *speech → features → model → severity score*. Cornell's PPD application lapsed — EHR-based PPD prediction found no commercial champion. **No patent found claims perinatal-specific voice screening in an Indian language, or ASHA-mediated collection.**

**Freedom to operate.** For a student project, publishing, benchmarking and research are not infringement: India's Patents Act exempts experimental use (s.47), and US enforcement against academic use is effectively nil. **Reimplementing a patented method for research is fine; shipping a product that practises the claim is not.** If this becomes a company, Ellipsis' family is the first FTO opinion to commission. Not legal advice.

## 5. Academic prior art: the novelty claim is already taken

**Griffin, Talbot, Larsen & Grimm (Videra Health), *Women's Health Reports* 2026.** n=275 US pregnant and postpartum women; one open-ended smartphone video plus EPDS; DeBERTa text, HuBERT audio, ElasticNet. **AUC 0.886 at EPDS ≥10; sensitivity 84.4%, specificity 76.9%; MAE 3.42** ([2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13422260)). Caveats: 75% of the sample was *prenatal* (57–67 postnatal observations), Prolific-recruited, ~20% excluded for unusable audio; in ablation text-only AUC 0.860 against audio-only 0.717, and fusion did not beat text. A company product, not neutral science.

**Han et al. (Qingdao University), *Frontiers in Public Health* 2026.** n=64 Chinese postpartum women, 32/32 balanced; 65 Librosa acoustic features plus 7 socio-ecological risk factors; best model AUC 0.871 (random-forest fusion), voice-only 0.860; SHAP reported; calibration poor (Hosmer-Lemeshow p<0.001) ([2026](https://pmc.ncbi.nlm.nih.gov/articles/PMC13549822)). Small, single-centre, balanced by design.

Also relevant: a 2026 systematic review of ML for postpartum depression (Victor et al., *Frontiers in AI*); a Bangladeshi visual-scenario PPD app for low-literacy users (BMC Health Serv Res 2025, weak design); and StandStrong (Nepal, 2021), using Bluetooth and ambient audio with young mothers — the closest thing to passive perinatal sensing in South Asia.

**What does not exist:** any multimodal PPD model developed and validated in an Indian language; any built on ASHA-collected audio at the home visit; any evaluated against *interviewer-administered* EPDS; any published calibration or subgroup fairness analysis. India's one multimodal attempt (Lilhore, 2024) reports >98% F1 — a leakage artefact, not evidence.

## 6. Failed and abandoned efforts

- **Kintsugi (2026):** $30M, strong peer-reviewed data, four years of pre-submission, no filing, no revenue. Regulatory cost exceeded runway; a screening tool with no reimbursement code has no buyer.
- **Mindstrong (2023):** >$100M on passive smartphone phenotyping; wound down with 130 layoffs (trade press). Sensing without an attached clinical action is a science project.
- **Expectful (2023→2025):** acquired by Babylist, converted to content, discontinued. Perinatal wellness content monetises; perinatal *measurement* does not. **Sanvello** and **Woebot** both folded or shut in 2025.
- **Pear Therapeutics (2023):** bankruptcy despite FDA authorisations — the prescription-DTx cautionary tale MamaLift Plus now walks.

Every failure was commercial or regulatory; none was scientific.

## 7. White space

| Capability | Who has it | Missing for India |
|---|---|---|
| Voice depression screening | Kintsugi (dead), Ellipsis, Sonde, Canary | No Indian-language or code-mixed validation; no regulatory precedent |
| Multimodal PPD detection | Videra (US), Qingdao (CN) | Neither Indian-language, ASHA-collected, nor fairness-tested |
| Perinatal screening at scale | Tamil Nadu PICME (EPDS, 12k VHNs) | Questionnaire only; no triage intelligence, no audio |
| ASHA-delivered perinatal care | Sangath (THPP, SAHARA, EMPOWER) | Human-only; no decision support or risk stratification |
| Low-literacy screening | Bangladesh PPD app (visual scenarios) | No speech option for women who cannot read at all |
| Clinician-in-the-loop triage | Nobody credibly | Systems output a score, not an explainable recommendation |
| National referral backbone | Tele-MANAS | No perinatal routing, screening intake or ASHA linkage |

**Defensible niches, ranked:**

1. **Audio-only, code-mixed Indian-language PPD triage.** No competition; feature-phone compatible (IVR or WhatsApp); no literacy requirement.
2. **ASHA-workflow instrument.** A 3–5 minute doorstep protocol outputting "escalate today / review / routine", offline-first, syncing to PICME or RCH.
3. **Explainable abstention.** Show the three cues driving the score and *refuse to score* on poor audio — directly addressing both 2026 papers' calibration weaknesses.
4. **Perinatal confound handling.** Infant crying, sleep deprivation, anaemia, thyroid dysfunction and lactation corrupt adult depression voice models; no published model controls for these.

## 8. Positioning

Position as **screening triage infrastructure for the Indian postnatal home visit** — not a diagnostic AI, not a Kintsugi clone. Claim triage, not diagnosis: the output is a referral decision a human makes; the model ranks and explains it. Do not compete on modality count; compete on setting, language, workflow and honesty.

**Suggested novelty claim (defensible today):**

> *We present the first postpartum depression screening model developed and validated in an Indian language using ASHA-collected, code-mixed speech at the postnatal home visit, evaluated against interviewer-administered EPDS with published calibration, language-subgroup fairness and an explicit abstention pathway.*

Every clause is checkable; none overlaps Kintsugi (English, adult, defunct), Ellipsis (US payer care) or Videra (US, self-report, 75% prenatal).

## Implications for our project

- **Drop "no one has done multimodal PPD" from every deck.** It is false as of 2026; a reviewer will find Griffin et al. in one search. Use the India/language/ASHA claim instead.
- **Kintsugi's death is our strongest argument, not our weakest.** The science is publishable; the regulated path is unaffordable — a project that explicitly does not chase FDA or CE is rationally positioned.
- **Build audio-only first.** Text pipelines perform better but need literacy, smartphones and connectivity — exactly what our population lacks. Test whether acoustic and prosodic features alone clear a usable triage bar; if not, say so.
- **Recruit postnatal, not prenatal, and score against interviewer-administered EPDS** with the ASHA present, recording inter-rater agreement on a subsample. Videra's sample was 75% pregnant, so its PPD claim rests on ~60 women.
- **Report calibration, subgroup fairness by language and education, and abstention rate.** Both 2026 papers are weak here — the place a student project can beat a funded company.
- **Instrument the workflow, not just the model.** The e-mhGAP result (Nigeria 88% detection against Nepal's 10% adoption, same app) shows adoption, not AUC, decides impact. Prototype the ASHA screen, the abstention state and the escalation handoff.
- **Treat Ellipsis' patent family as the FTO boundary** if this becomes a company; for now cite it, design around the weighted-model-to-severity claim, and publish everything.
- **Line up a state partner early** (Tamil Nadu PICME is the precedent) and pre-register the protocol. Without a route into an existing workflow, this is another app that dies at pilot.

*Caveats: Kintsugi's ~$16M spend and the 71.3%/73.5% figures come from secondary coverage; Ellipsis' FDA-trial status is commentary; † claim scope is inferred; funding and company-reported effects are unverified. Paywalled journals and delisted trade articles are cited by outlet and year rather than URL. URLs accessed 14 December 2026.*
