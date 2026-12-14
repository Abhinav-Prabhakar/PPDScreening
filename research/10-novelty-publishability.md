# 10 — Novelty and Publishability Assessment

**Status:** working memo, PPD multimodal screening project (Bangalore; 3 students + supervising professor).
**Cut-off:** December 2026. **Method:** PubMed E-utilities (esearch → esummary → efetch), doi.org handle resolution, Crossref, ACL Anthology, arXiv. Every DOI/PMID below was resolved against a live record. `n.r.` = not reported in the record checked.

**Bottom line:** every *component* of our system exists; the *combination*, the *population* and the *honesty of the evaluation* do not. Our asset is not a new architecture but a leakage-controlled, multilingual, externally validated, calibrated pipeline on a cohort nobody else has. Papers claiming >95% accuracy on PPD are broken, and reviewers know it.

---

## 1. Literature inventory, 2015–2026

Context: pooled PPD prevalence in India 22% [1], 23.5% in a 2026 subnational meta-analysis [2]. Hindi EPDS at cut-off 9/10: sensitivity 65.4%, specificity 79.7%, AUC 0.735 [3]. Pooled EPDS sensitivity against diagnostic interview is only ~66% [4] — the label ceiling for every study below.

Table 1.

| # | Study | Yr · Country | n | Modalities | Method | Performance | Limitation |
|---|---|---|---|---|---|---|---|
| 1 | Amit [9] | 2021 · UK | 266,544 | primary-care EHR | boosted ensembles | strong internal, poor transfer | no prospective use |
| 2 | Hochman [10] | 2021 · Israel | 214,359 | structured EHR | GBM | AUC 0.712; sens 34.9% @ spec 90.5% | unusable sensitivity |
| 3 | Zhang Y [11] | 2021 · US | one system | EHR | ensemble | AUC 0.937 dev / 0.886 temporal | single system, EPDS label |
| 4 | Clapp [12] | 2025 · US | 29,168 | EHR | regression + ML | AUC 0.721; Brier 0.087; PPV 28.8% @ 90% spec | the honest reference |
| 5 | Wong [13] | 2024 · US | n.r. | EHR | bias-mitigated | AUROC 0.61–0.64 | models are weak |
| 6 | Ma [14] | 2025 · US | 12,284 | EHR + census | random forest | AUC 0.733 | tertiary fragmentation |
| 7 | Shin [15] | 2020 · US | 28,755 | PRAMS survey | RF vs 8 others | AUC 0.884 (10-fold CV) | self-report circularity |
| 8 | Matsuo [16] | 2022 · Japan | 10,013 | questionnaire | logistic regression | AUC 0.630 → 0.702 | modest |
| 9 | Zhang W [17] | 2020 · China | 508 | survey | SVM | AUC 0.78 | small, single site |
| 10 | Wang Y [18] | 2024 · China | 3,174 | 3-wave survey | random forest | AUC 0.856–0.917 | repeated self-report |
| 11 | Zhang R [19] | 2025 · China | 2,055 | EMR | XGBoost + SHAP | AUC 0.849 | random split |
| 12 | Sibbald [20] | 2025 · Netherlands | 2,865 | registry | Lasso | high spec, low sens; from 12 wk | no multimodal |
| 13 | Griffin [21] | 2026 · US | 275 | speech | HuBERT + DeBERTa | AUC 0.886; sens 84.4% / spec 76.9% | industry, English only |
| 14 | Han [22] | 2026 · China | 64 | voice + risk | late fusion | AUC 0.871 | n=64, no external set |
| 15 | Voice DL [23] | 2025 · n.r. | 172 | mel-spectrograms | EfficientFormer V2-L | sens 1.00; AUC not ≠ EPDS | tiny |
| 16 | Gabrieli [24] | 2020 · Switzerland | 56 | infant cry | CNN | 89.5% accuracy | infant ≠ maternal diagnosis |
| 17 | Fanos [25] | 2023 · Italy | 154 | maternal voice | SER | preliminary | underpowered |
| 18 | Lilhore [26] | 2024 · India | "PPDD" | text + audio | CNN-BiLSTM | F1 > 98% | **cautionary**: leakage |
| 19 | De Choudhury [27] | 2013 · US | n.r. | Facebook | classifiers | foundational | pre-2015 baseline |
| 20 | Fatima [28] | 2019 · Pakistan | Reddit | text | classical ML | 86.9% content acc | content ≠ diagnosis |
| 21 | Shatte [29] | 2020 · Australia | 365 fathers | text | supervised ML | recall 0.82 | fathers only |
| 22 | Gopalakrishnan [30] | 2023 · India | Reddit | text | hybrid ASHN | prec 0.78 / rec 0.72 | US-platform data |
| 23 | JAMIA Open [31] | 2023 · US | Reddit | text | transformer | n.r. | phenotype only |
| 24 | Hurwitz [32] | 2024 · US | <20 cases | Fitbit | intraindividual RF | mAUC 0.85 | too few cases |
| 25 | PocketPPD [33] | 2026 · Japan | 61 | passive phone | boosting | AUC 0.75; 0.83 + self-report | preprint, tiny |
| 26 | Slyepchenko [34] | 2022 · Canada | 100 | actigraphy, light | mixed models | rhythms predict mood | no deployment |
| 27 | Poudyal [35] | 2021 · Nepal | feasibility | passive sensing | descriptive | feasibility only | LMIC precedent |
| 28 | Suharwardy [36] | 2023 · US | 192 | chatbot RCT | RCT | no EPDS/GAD-7 difference | engagement bottleneck |
| 29 | Rosie [37] | 2024 · US | pilot | conversational | pilot | n.r. | no RCT |
| 30 | Assistant audit [38] | 2021 · US | 8 assistants | voice | vignette audit | 14–29% appropriate | consumer-AI safety gap |

**Reading of Table 1.** Every high AUC is a single site, random split, self-report label; external validation collapses it to 0.61–0.75 [12,13]. Speech is the most promising unstructured modality but is English-only and industry-led [21]. Nothing here is multimodal in our sense. A 2026 JMIR scoping review of 65 studies found 87.7% unimodal, <5% multimodal or unstructured, external validation "scarce" [5]; earlier reviews agree [6–8].---

## 2. Adjacent literature

Table 2. Not PPD, but what reviewers will benchmark us against.

| Study | Yr | Domain | What matters |
|---|---|---|---|
| DAIC-WOZ / E-DAIC | 2014–19 | multimodal depression | 189 sessions (E-DAIC 275), audio+video+text, PHQ-8 — the de facto benchmark; depression, not perinatal |
| EATD-Corpus | 2022 | Chinese audio+text | first public Chinese speech+text depression corpus; non-English speech work publishes |
| Multimodal meta [39] | 2025 | depression | pooled AUC 0.95 multimodal vs 0.84–0.92 unimodal — fusion helps, on curated sets |
| Leakage audit [40] | 2026 | DAIC-WOZ/E-DAIC | leaky protocol inflates Macro-F1 by **27–33 points**; leakage-free trimodal F1 0.621 / AUC 0.676 |
| LLM screening [41] | 2025 | DAIC-WOZ | LLM AUC 0.7–0.8, no better than trained models |
| Phenotyping review [42] | 2026 | peripartum | 14 studies, three data classes, heterogeneity blocks meta-analysis |
| Sensing review [43] | 2026 | perinatal | 12/15 studies high risk of bias; adherence is the constraint |
| HappyMums [50] | 2025–26 | 6 countries | 1,000 pregnant participants — the scale bar for a "real" study |
| LMIC review [44] | 2025 | 8 LMIC countries | 19 studies, 3 chatbots, almost no validation — our niche |

**Inference.** The multimodal-depression field has methods and no perinatal data; the perinatal-ML field has cohorts and no unstructured modalities or rigorous evaluation. The intersection is empty, and it is a *data* problem, not an algorithm one.

---

## 3. Gap analysis

Table 3.

| Gap | Evidence | Closest work | Size | Our edge |
|---|---|---|---|---|
| **G1** multimodal fusion in PPD | 87.7% unimodal [5]; no fusion study with clinical label | Han 2026, n=64 [22] | Large | four streams in one visit |
| **G2** external validation, India | AUC collapse [12,13]; <5% validate [5] | none | Large | two sites + rural camp |
| **G3** non-English, code-mixed speech | English-only [21]; no Hindi/Kannada PPD speech study found | EATD (depression only) | Large | natural Hindi–Kannada–English |
| **G4** EPDS-as-input circularity | EPDS used as feature *and* label [15,18]; Clapp commentary: 0.75 → 0.65 without EPDS [12] | no formal audit | Med–Large | we can run the ablation |
| **G5** calibration, net benefit | almost absent; only Clapp reports Brier and PPV [12] | Clapp 2025 | Medium | one afternoon of work |
| **G6** mother–infant interaction | infant cry only [24]; no dyadic video | none | Medium (risky) | we already film feeding |
| **G7** fairness by language/caste/class | Hispanic gap noted [14]; nothing in India | none | Medium | Indian cohort |

---

## 4. Candidate contributions, ranked

Table 4. Scored 1–5 on novelty (N), feasibility (F), clinical value (C).

| ID | Contribution | Claim | Why novel | Data | Proving experiment | Failure risk | N | F | C | Σ |
|---|---|---|---|---|---|---|---|---|---|---|
| C2 | **Leakage-controlled multilingual multimodal model** | fused speech + video + text + clinical beats best unimodal *and* EPDS, under a leakage-free protocol | no multimodal PPD model; no code-mixed speech; leakage-free protocol new to PPD | 250–400 women, 4 streams, interview subsample | nested CV + held-out site; modality ablation; EPDS-in/out arms | fusion adds nothing over speech | 5 | 3 | 5 | **13** |
| C4 | **EPDS leakage audit + benchmark protocol** | much reported PPD-ML performance is an artefact of EPDS features; we quantify it | nobody has done it for PPD; DAIC-WOZ precedent lands [40] | public data + our pilot | re-run 8–10 model classes with/without EPDS; ΔAUC decomposition | "obvious" unless Δ is striking | 3 | 5 | 4 | **12** |
| C1 | **Multilingual speech-only screening** | Hindi/Kannada/English model reaches AUC ≥0.75 vs interview | first Indian-language PPD speech model | 300+ recordings, 60–80 interview cases | leave-one-language-out; per-language calibration | label noise, accent confounds | 4 | 4 | 4 | **12** |
| C5 | **Transport validation** | Indian PPD model holds AUC ≥0.70 and calibration at a second site | first external validation of any Indian PPD model | 2-site EHR + camp | TRIPOD+AI external validation, DCA | sites too similar | 3 | 5 | 4 | **12** |
| C7 | **Equity audit** | performance and net benefit vary by language, caste, class, geography | no Indian fairness analysis in perinatal AI | same cohort, stratified | subgroup AUC/calibration, reweighting | cells too small | 4 | 4 | 3 | **11** |
| C8 | **ASHA silent-mode deployment** | model runs in PHC workflow with acceptable alert burden, no harm at 3 months | no LMIC deployment of multimodal PPD AI | 150–250 prospective | DECIDE-AI early-live evaluation | IRB timeline; alerts ignored | 4 | 2 | 5 | **11** |
| C6 | **Mother–infant interaction signal** | dyadic gaze/touch/vocal synchrony adds signal beyond maternal speech | genuinely unstudied | 150 dyads + coding | incremental value over maternal-only | coding cost, weak signal | 5 | 1 | 3 | **9** |

**Recommendation.** **Primary: C2**, delivered as *"A leakage-controlled multilingual multimodal model for PPD screening in India, with external validation and decision-curve analysis."* It absorbs C1 (speech is a stream), C5 (the external site is the validation arm) and C7 (equity becomes a subsection). One cohort, one paper, four claims. **Backup: C4** — needs no new data, can be written from public sets plus our first 100 participants, and is the highest-certainty acceptance. **Park C6 and C8**: good second papers, not first papers for three students.

---

## 5. Venues

Table 5.

| Venue | Type | Fit | Turnaround | Realism | Note |
|---|---|---|---|---|---|
| **JMIR Mental Health** | journal | excellent | 6–10 wk | **Realistic** | APC |
| **JMIR mHealth uHealth** | journal | good if sensing-heavy | 6–10 wk | **Realistic** | APC |
| **npj Digital Medicine** | journal | good if framed as evaluation science | 8–14 wk | Aspirational–realistic | high APC |
| **IEEE JBHI** | journal | good for fusion + validation | 3–5 mo | **Realistic** | no APC, slow |
| **IEEE TAC** | journal | speech/fusion methods | 4–8 mo | Aspirational | method novelty |
| **Interspeech** | conference | speech-only paper | ~3 mo | **Realistic** | 4 pages |
| **ACL / EMNLP** | conference | only with a real NLP contribution | ~3 mo | Aspirational | code-mixed NLP |
| **CHI / CSCW** | conference | deployment/HCI angle | ~4 mo | Aspirational | different culture |
| **ML4H** | workshop | **best first outing** | 2–3 mo | **Realistic** | non-archival |
| **NeurIPS D&B** | track | only with a dataset release | ~4 mo | Aspirational | needs clean consent |
| **Frontiers in Psychiatry** | journal | safe fallback | 8–16 wk | **Realistic** | APC |
| **Indian J Psychiatry** | journal | clinical framing | 3–6 mo | **Realistic** | low APC |
| **Asian J Psychiatry** | journal | South-Asia framing | 2–4 mo | **Realistic** | indexed |
| **Lancet Digital Health** | journal | needs multi-site prospective endpoint | 8–16 wk | **Not realistic** in 18 mo | do not aim here |

**Sequence:** ML4H or Interspeech first (fast, establishes priority), then JMIR Mental Health or IEEE JBHI for the full pipeline, then a clinical journal for deployment and equity.

---

## 6. Reviewer objections

Table 6.

| Objection | Why it lands | Mitigation |
|---|---|---|
| **Small n** | ~300 with 60–90 events is underpowered for fusion | pre-register one metric; CIs; one pre-specified fusion model, not forty; power calculation |
| **No external validation** | the field's cardinal sin [5,12,13] | hold out a whole site, not a random split; report calibration slope/intercept |
| **Label leakage** | EPDS-as-feature is pervasive [15,18] | run the EPDS-in/out ablation as a *primary* analysis |
| **EPDS input and target** | circular by construction | target = MINI/SCID interview in a subsample; EPDS only as comparator |
| **Synthetic data** | Lilhore-style numbers aren't credible [26] | one sentence of provenance per dataset; never mix synthetic into a headline |
| **Cultural validity** | Hindi cut-off differs; EPDS translated, not re-validated [3] | validated Hindi version; language-specific cut-offs; no assumed invariance |
| **Missing modalities** | real clinics lose streams | modality-dropout table — that table *is* a contribution |
| **Calibration** | AUC hides unusable operating points | reliability diagram, Brier, slope; choose the point by net benefit |
| **Clinical utility** | "what does the ASHA do with it?" | decision curves, written escalation pathway, alert-burden estimate |
| **Privacy and fairness** | audio-video of mothers and infants; caste/class/language stratification now expected | on-device features, no raw upload, consent tiers, pre-specified subgroups |

---

## 7. Reporting standards in practice

Table 7.

| Standard | What it demands of us | Where we trip |
|---|---|---|
| **TRIPOD+AI** (2024) [45] | 27 items: intended use, data-flow diagram, participant flow, specification, calibration, fairness, code | we will skip the data-flow diagram and intended use |
| **STARD 2015** [46] | consecutive/random sampling, blinding, reference standard, 2×2 table, indeterminate results | our interview subsample is not consecutive — disclose it |
| **CONSORT-AI** (2020) [47] | trial only: input/output description, human–AI interaction, error analysis | needed for C8, not C2 |
| **DECIDE-AI** (2022) [48] | early live evaluation: stages, safety, human factors, error handling | C8 must follow it or be rejected |
| **PROBAST+AI** (2025) [49] | self-assess and publish the result | our risk of bias is "high" on sample size — say it first |

**Rule:** write the TRIPOD+AI checklist *before* the analysis; put the PROBAST+AI self-assessment in the supplement.

---

## 8. Publication plan

Table 8. Eighteen months, three students, one professor.

| Phase | Months | Work | Output | Risk |
|---|---|---|---|---|
| 0 | 0–2 | IRB, consent tiers, data dictionary, pre-registration | OSF protocol | ethics delay |
| 1 | 2–6 | pilot n=80, protocol hardening, ASHA interviews | internal report | recording quality |
| 2 | 6–12 | recruitment n=250–400; interview subsample 80–120 | locked dataset | attrition |
| 3 | 9–12 | **C4 leakage paper** from public data + pilot | ML4H / preprint | low |
| 4 | 11–15 | **C2 primary analysis**: ablations, calibration, DCA | JMIR MH / JBHI | fusion null result |
| 5 | 14–18 | external site + equity audit | second paper or C2 section | site access |
| 6 | 16–24 | C8 silent mode | DECIDE-AI report | IRB, partner bandwidth |

**Strongest defensible claim at 12–18 months:**
> *Under a leakage-free protocol with an interview reference standard, a multilingual multimodal model matched or modestly exceeded the EPDS as a screening tool (ΔAUC ≈ 0.05–0.10), held calibration at a held-out site, and showed a net-benefit window worth deploying — while single-modality and EPDS-inclusive models overstate performance by a quantifiable margin.*

Publishable in JMIR Mental Health, defensible in a viva, useful to a programme manager. It does not require beating the state of the art, because the state of the art is not real.

**Claim to avoid:** "detects PPD with 95%+ accuracy", or any "outperforms clinicians". Unsupportable at n≈300; one reviewer holding the 2026 leakage audit [40] ends the paper.

## 9. Honest assessment

Novelty: **moderate** — the methods are borrowed. Publishability: **good**, because the *evaluation* is the contribution in a field that is 87.7% unimodal and <5% externally validated [5]. Clinical value: **conditional** on the escalation pathway. Biggest threat: recruitment and label quality, not modelling.

---

## Implications for our project

- **Stop treating "multimodal" as the novelty.** It is the setting. The novelty is leakage control, external validation and calibration in an unstudied population.
- **Fix the reference standard now.** Without interview labels on 80–120 women, every number is an EPDS correlation.
- **Build the EPDS ablation into the protocol, not the discussion.** Cheapest high-credibility result; shippable at month 12 even if recruitment lags.
- **Pre-register and draft TRIPOD+AI before any modelling.** Two days that turn a student project into a study.
- **Hold out a whole site.** A random split reads as naivety or spin; a site split is the strongest seriousness signal available.
- **Report calibration and net benefit from day one.** Decision curves are nearly absent in PPD ML [12] and cost one afternoon.
- **Treat language as a first-class variable.** Code-mixed Hindi–Kannada–English is our only unavailable-elsewhere asset; never pool languages silently.
- **Do not chase AUC >0.90.** Target 0.72–0.80 with honest CIs and a usable operating point — what the best external validations achieve [12].
- **Design the ASHA pathway alongside the model.** C8 without a written escalation protocol is an ethics problem, not a paper.
- **Write C4 first.** A methods paper at month 9 de-risks the programme and guarantees a publication whatever the fusion model does.

---

## References

1. Upadhyay RP et al. 2017. Bull World Health Organ. doi:10.2471/BLT.17.192237
2. India subnational PPD meta-analysis. 2026. Women Health. PMID 41736649
3. Joshi U et al. 2020. Asian J Psychiatry. PMID 31927197
4. Levis B et al. 2020. BMJ. doi:10.1136/bmj.m4022
5. Alkhateeb M et al. 2026. J Med Internet Res. PMID 41505715
6. Saqib K et al. 2021. JMIR Ment Health. doi:10.2196/29838
7. Xia J et al. 2025. Front Public Health. doi:10.3389/fpubh.2025.1631705
8. Ruger-Navarrete A et al. 2025. Front Psychiatry. PMID 41641079
9. Amit G et al. 2021. BMC Pregnancy Childbirth. doi:10.1186/s12884-021-04087-8
10. Hochman E et al. 2021. Depress Anxiety. PMID 33615617
11. Zhang Y et al. 2021. J Affect Disord. doi:10.1016/j.jad.2020.09.113
12. Clapp MA et al. 2025. Am J Psychiatry. PMID 40384019
13. Wong EF et al. 2024. JAMA Netw Open. PMID 39625723
14. Ma Z et al. 2025. J Clin Med. PMID 41010848
15. Shin D et al. 2020. J Clin Med. PMID 32911726
16. Matsuo S et al. 2022. J Obstet Gynaecol Res. PMID 35438215
17. Zhang W et al. 2020. JMIR Med Inform. PMID 32352387
18. Wang Y et al. 2024. J Affect Disord. PMID 39154983
19. Zhang R et al. 2025. JMIR Med Inform. PMID 39864955
20. Sibbald L et al. 2025. Sci Rep. PMID 41044170
21. Griffin J et al. 2026. Womens Health Rep. PMID 42539323
22. Han X et al. 2026. Front Public Health. PMID 42712390
23. Voice deep-learning PPD study. 2025. Discover Mental Health. doi:10.1007/s44192-025-00138-0
24. Gabrieli G et al. 2020. Behav Sci. doi:10.3390/bs10020055
25. Fanos V et al. 2023. J Pediatr Neonat Individual Med. doi:10.7363/120222
26. Lilhore UK et al. 2024. Sci Rep. PMID 38402249
27. De Choudhury M et al. 2013. CHI (Facebook postpartum). doi:10.1145/2470654.2466447
28. Fatima I et al. 2019. Expert Syst. doi:10.1111/exsy.12409
29. Shatte ABR et al. 2020. Cyberpsychol Behav Soc Netw. PMID 32915660
30. Gopalakrishnan A et al. 2023. Brain Inform. PMID 37906324
31. Reddit transformer pipeline. 2023. JAMIA Open. doi:10.1093/jamiaopen/ooad094
32. Hurwitz E et al. 2024. JMIR mHealth uHealth. PMID 38696234
33. PocketPPD. 2026. arXiv:2607.17185 `[preprint]`
34. Slyepchenko A et al. 2022. J Clin Psychiatry. PMID 35044728
35. Poudyal A et al. 2021. BMC Med Inform Decis Mak. doi:10.1186/s12911-021-01473-2
36. Suharwardy S et al. 2023. AJOG Glob Rep. PMID 37560011
37. Rosie chatbot pilot. 2024. JMIR Form Res. doi:10.2196/51361
38. Voice-assistant PPD audit. 2021. JMIR mHealth uHealth. doi:10.2196/24045
39. Multimodal depression meta-analysis. 2025. npj Digit Med. doi:10.1038/s41746-025-01933-3
40. Leakage-free multimodal screening. 2026. Bioengineering. PMID 42791881
41. LLM depression screening. 2025. ACM TMIS. doi:10.1145/3673906
42. Peripartum digital phenotyping review. 2026. npj Digit Med. PMID 42031978
43. Perinatal mobile sensing review. 2026. JMIR Ment Health. PMID 42789770
44. Anaduaka O et al. 2025. BMJ Ment Health. doi:10.1136/bmjment-2024-301445
45. Collins GS et al. 2024. TRIPOD+AI. BMJ. doi:10.1136/bmj-2023-078378
46. Bossuyt PM et al. 2015. STARD. BMJ. doi:10.1136/bmj.h5527
47. Liu X et al. 2020. CONSORT-AI. Nat Med. doi:10.1038/s41591-020-1034-x
48. Vasey B et al. 2022. DECIDE-AI. Nat Med. PMID 35585198 · doi:10.1038/s41591-022-01772-9
49. Moons KGM et al. 2025. PROBAST+AI. BMJ. doi:10.1136/bmj-2024-082505
50. HappyMums protocol. 2025–26. PMC12878465 `[protocol]`
