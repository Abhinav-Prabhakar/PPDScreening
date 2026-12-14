# 05 — Clinical / Tabular ML for Postpartum Depression

**Scope:** structured-data PPD risk prediction, the EPDS as a data source, predictor signal strength, label-source agreement, tabular ML practice, sample size, a proposed data dictionary, and what an honest baseline should score.
**Compiled:** 2026-12-14. Bangalore OPD context. Sources are primary papers/reviews where possible; numbers lifted from review tables are flagged.

---

## 1. Published PPD risk models on structured data (2015–2026)

### 1.1 What exists

- Two families: **(a) EHR/administrative** models predicting *recorded diagnosis or treatment* (large n, weak labels, AUC 0.70–0.75 externally); **(b) prospective questionnaire cohorts** predicting *EPDS caseness* (n 300–3,000, AUC 0.78–0.86 internally, rarely externally validated).
- **Headline pattern:** internal AUCs of 0.85–0.94 collapse to 0.65–0.75 under external validation or a label change from "coded diagnosis" to "screen positive." The JAMA Network Open 2024 bias study (n=19,430) predicting EPDS/PHQ-9 positivity from routine EHR data got **AUROC 0.602–0.635** across LR, RF and XGBoost — the most honest number in the literature (PMID 39625723).

### 1.2 Systematic reviews and their risk-of-bias verdicts

| Review | Studies | Key finding | RoB |
|---|---|---|---|
| Front Public Health 2025, doi:10.3389/fpubh.2025.1631705 | 11 | RF/SVM/LR all AUROC >0.9; top predictors age, pregnancy stress, mental-health history, education, marital relationship, sleep | PROBAST: "certain risk of bias"; generalisability limited |
| PROBAST+AI review, ScienceDirect 2026 (S0266613826000823) | 13 studies / 64 models, n 1,065–573,634 | Predictors: age, race, marital status, education, income, antenatal mental illness, BMI, pregnancy complications | **High RoB in 10/13 development and 12/13 validation studies**; all low applicability concern |
| JMIR 2026 scoping review, doi:10.2196/77376 | 65 | 75% used sociodemographic, 68% psychological, 55% obstetric data; only 44.6% did any imputation; external validation scarce | "limited sample sizes, geographic bias, no standard feature set" |
| JMIR Ment Health 2021, doi:10.2196/29838 | 14 | SVM 0.78–0.86, RF 0.88, XGBoost 0.80, LR 0.93 | Heterogeneous best algorithm; small studies |
| J Affect Disord 2022 review (S0165032722004323) | 11 | All AUC >0.7; SVM most used; only 3 used biological variables | Variable selection inconsistent |
| Artif Intell Med 2026 review (S093336572600062X) | 25 | Gradient boosting best; "vast majority" AUC >0.7 | Few meet rigorous standards; no translation |

**Recurring failures** (avoid by name in our write-up): outcome = diagnosis code, so the model learns *who gets coded* (access/help-seeking); predictors include the outcome instrument (EPDS as input while EPDS is the label — circular); no external validation; random split instead of temporal/site; no calibration; EPV <5 with 40+ candidates.

### 1.3 Required comparison table

| Study | Country | n | Features | Model | AUC / sens / spec | Validation | Limitation |
|---|---|---|---|---|---|---|---|
| Zhang 2021 (J Affect Disord; PMC7738412) | USA | 15,197 dev; 53,972 val | Mental-health history, comorbidity, obstetric complications, meds, demographics | Regularised LR, RF, SVM | 0.937 dev / 0.886 val | Multi-site external | Outcome = treatment/diagnosis code; treatment prevalence well below illness prevalence; optimistic |
| Amit 2021 (BMC Preg Childbirth 21:630) | UK | 266,544 | Demographics, pregnancy complications, meds, service use | XGBoost + SHAP | EHR alone 0.72–0.74; EHR+EPDS **0.844**, sens 0.76 @ spec 0.80 | Random, geographic, temporal splits | Diagnosis/treatment label; EPDS available in only 5,959 |
| Clapp 2025 (Am J Psychiatry 182:551; PMID 40384019) | USA | 29,168 (14,150 external) | Sociodemographics, medical history, prenatal EPDS | Elastic net | **0.721** external, Brier 0.087, PPV 28.8% @ 90% spec, NPV 92.2% | True external (3 hospitals) | Excluded prior depression; 9.2% prevalence; no full-term follow-up |
| JAMA Netw Open 2024 (PMID 39625723) | USA | 19,430 | Routine EHR, bias-mitigation reweighting | LR, RF, XGBoost | **0.602–0.635** | Internal + subgroup fairness | Predicting *screen positivity* is intrinsically hard; low ceiling |
| Betts 2020 (J Psychiatr Res 130:35) | Australia | 75,054 | Administrative perinatal variables | Boosted trees | 0.80 (0.76–0.83) | Temporal validation | Outcome = psychiatric *admission*; only women with antenatal mental-health indicator |
| Khushi 2025 (J Affect Disord 392:120180) | Australia | 205,495 | 945 administrative + antenatal EPDS | GBT vs elastic net | 0.79 (0.76–0.82) | Test set | Admission outcome; no outpatient/community visits |
| Wang 2025 (J Transl Med, doi:10.1186/s12967-025-06289-6) | China | 1,138 | 11 biopsychosocial vars incl. primary caregiver, mother-in-law care | LR / ANN | LR 0.801 prenatal, 0.858 postpartum | Random split + CV | Single hospital; EPDS label; no external |
| JMIR Med Inform 2025 (e58649) | China | 2,055 | 78 vars (psychosocial, obstetric, labs) | XGBoost | 0.849 | Random split | Retrospective, single institution |
| Wakefield 2023 (AJPM Focus 2:100100) | USA | 8,454 | Sociodemographics + prepregnancy mental health | RF, LR | 0.91 full / **0.79** parsimonious | Internal CV | 4% outcome (treatment); nuMoM2b is not OPD-realistic |
| Front Psychiatry 2026 (doi:10.3389/fpsyt.2026.1887667) | China | 553 (150 external) | Routine clinical vars | XGBoost + web calculator | External validation reported | Yes — rare | Small external n; EPDS ≥9 label |
| JMIR Med Inform 2020 (e15516) | China | n/r | Questionnaire + clinical | RF, SVM | Sens 0.69, AUC 0.78 | Hold-out | Low sensitivity; single site; n not extracted [UNVERIFIED] |

**Bottom line:** the credible external-performance band for clinical-only PPD models is **AUC 0.65–0.75**. Anything ≥0.85 external should be treated as a label artefact until proven otherwise.

---

## 2. The EPDS as data

### 2.1 Structure and scoring

- 10 items × 0–3, **total 0–30**, 7-day recall. Items 1, 2, 4 positively worded (0→3); items 3, 5–10 reverse-scored. **Items 1–2 are the only positively framed items** and the most often mis-scored/mis-understood in translation.
- **Item 10** ("thought of harming myself") is a safety flag, *not* a suicidality scale: any score >0 needs same-visit risk assessment regardless of total; it does not specifically measure suicidal intent.
- Scoring errors are real: one audit of 496 forms found **17% of clinicians made ≥1 error**, mostly 1 point (PMC11546415).

### 2.2 Factor structure

- Most consistent: **three correlated factors** — anhedonia (1–2), anxiety (3–6), depressive affect (7–10). Strict longitudinal invariance in Chinese cohorts (BMC Public Health 2025, doi:10.1186/s12889-024-21213-1) and Spanish cohorts (doi:10.1155/hbe2/8792831). A two-factor variant (anhedonia vs depression+anxiety) also fits. Item 6 loads inconsistently across cultures.
- **India:** Oriya → three factors (cognitive, somatic, anxiety), α=0.81. Hindi → anxiety/depressed affect/anhedonia, α=0.859, AUC 0.912 at cut-off 9. Marathi → three factors, cut-off 12, sens/spec 95%/95%.
- The anxiety subscale correlates only moderately with proper anxiety measures (r≈0.52 vs STAI-6) — **EPDS is not an anxiety screener** (PLoS One 2019, doi:10.1371/journal.pone.0221894).

### 2.3 Thresholds, especially India

| Context | Cut-off | Sens | Spec | Source |
|---|---|---|---|---|
| International IPD meta-analysis, semi-structured interview | ≥10 | 0.85 | 0.84 | Levis 2020, BMJ 371:m4022 |
| Same | **≥11** | **0.81** | **0.88** | "optimal" |
| Same | ≥13 | 0.66 | 0.95 | misses ~1/3 of major depression |
| India, pooled (7 studies, n=1,003) | ≥13 | 88.9% | 93.4% | BMC Psychiatry 2021, doi:10.1186/s12888-021-03190-6 |
| India, pooled at locally optimal cut-offs (9–13) | ≥9–13 | 94.4% | 90.8% | same |
| India, individual studies | 6/7 to 12.5/13 | 65–100% | 78–98% | same; wide range |
| Hindi antenatal | 9/10 | 65.4% | 79.7% | Asian J Psychiatr 2020 (AUC 0.735) |
| Kannada antenatal (Fernandes 2011) | ≥13 | 100% | 84.9% | AUC 0.95, PPV 52% |
| Marathi (Khapre 2017) | ≥13 | 93.8% | 94.9% | AUC 0.968 |

**Use ≥10/11 for a sensitive screen, ≥13 for a specific one. Do not mix.** Indian pooled estimates are flattered by small samples, convenience recruitment and non-blinded interviewers.

### 2.4 Known limitations

- **Screening ≠ diagnosis.** A positive EPDS is not MDD; a negative does not exclude it. High scores also occur in PTSD, anxiety and adjustment disorder.
- **Deliberately somatic-sparing.** Cox omitted somatic and bonding items — a *strength* in pregnancy (fatigue/nausea are universal) but it under-detects depression presenting somatically, common in Indian primary care.
- **Cultural/linguistic performance.** Only one LMIC validation met all criteria for culturally sensitive translation; items 1–2 ("laugh", "look forward with enjoyment") are repeatedly not understood (BMC Preg Childbirth 2016, doi:10.1186/s12884-016-0859-2). Verbal administration turns it into a semi-structured interview with different psychometrics.
- **Ceiling on prediction.** Predicting EPDS≥13 caps achievable AUC: the label itself has ~66% sensitivity against SCID. You cannot out-predict your label's validity.

### 2.5 Items as features vs labels — rules

- **As label:** total with a pre-registered cut-off (≥10 sensitive / ≥13 specific) plus a sensitivity analysis at ≥11. Using the continuous total changes the estimand from case detection to symptom severity — say so if you do it.
- **As features:** legitimate only for *prospective* prediction (antenatal → postnatal EPDS). It will dominate (Clapp: EPDS alone 0.683, full model 0.721, without EPDS 0.647).
- **Never** use EPDS items as both feature and label at the same timepoint — tautology, and reviewers now look for it (the "Qi vs Amit" distinction is explicit in the 2026 Frontiers review).
- **If used:** total + 3 subscales, not 10 dummies. At n<1,000, 10 items plus 35 covariates overfit. Never impute a missing EPDS and then use it as a label — that manufactures cases.

---

## 3. Which predictors actually carry signal

Effect sizes below are pooled/adjusted estimates from meta-analyses, not univariable correlations. Full umbrella review: Front Public Health 2026, doi:10.3389/fpubh.2025.1714668 (77 meta-analyses, 53 factors, 25.7M women).

### 3.1 Strong (use these)

| Predictor | Effect size (95% CI) | Source / note |
|---|---|---|
| Prior depression | OR 3.09 (1.62–5.93) | Liu 2022, via umbrella |
| Antenatal depression | OR 4.58–7.70 | BJPsych Open 2026 umbrella |
| Antenatal anxiety | OR 2.64–7.07 | same |
| History of any mental disorder | OR 3.09–4.82 | same |
| IPV (any, lifetime) | OR 2.50 (2.12–2.95) | Wei 2024, n=388,966 |
| IPV during pregnancy | OR 3.59 (2.48–5.20) | Br J Psychiatry 2026 |
| Emotional IPV in pregnancy | OR 4.11 (2.61–6.47) | same |
| Poor social support | OR/RR 3.57 (2.29–5.54) | Zeleke 2021; range 2.57–5.96 across reviews |
| Low marital satisfaction | RR 3.47 (1.96–6.12) | Wei 2025 |
| Unintended pregnancy | OR 1.55 (1.38–2.03) | Nelson 2022; Class I evidence |
| Poor antenatal sleep quality | OR 2.71 for PPD | J Affect Disord 2023, n=39,574; earlier meta-analysis lnOR 1.49 |
| Postpartum insomnia | OR 5.69 (3.33–9.74) | single cohort n=178, conference abstract — large but imprecise [UNVERIFIED] |
| Adverse childhood experiences | OR 2.31 (2.04–2.63) | Fu 2024 |
| Prenatal stressful life events | OR 1.82 (1.52–2.17) | Ding 2023 |
| Family history of psychiatric disorder | OR 2.08 (1.67–2.59) | Zacher Kjeldsen 2022 |
| Substance use | OR 3.67 (2.31–5.85) | Pacho 2023 |
| Preterm birth / low birthweight | OR 1.79 (1.46–2.21) | Eduardo 2019 |
| Gestational diabetes | OR 1.59 (1.22–2.07) | Azami 2019 |
| Obesity | OR 1.30 (1.20–1.42) | Molyneaux 2014 |
| Anaemia | OR 1.53 (1.32–1.78) | Kang 2020 |

### 3.2 Weak, inconsistent, or confounded

- **Delivery mode:** caesarean OR **1.12 (1.04–1.20)** in the largest meta-analysis (844,328 women) — significant, clinically trivial. Indian hospital studies report much larger raw associations, because emergency caesarean tracks obstructed labour, fetal distress and NICU. **Do not expect delivery mode to carry a model.**
- **Parity/gravidity:** inconsistent; likely a proxy for prior difficult birth and children at home. **Age:** U-shaped; Indian meta-regression found *older* mothers at higher prevalence, opposite to UK EHR models. Use a non-linear term or drop.
- **Income/education:** associated but modest and confounded by caste, household structure and food insecurity. nuMoM2b ranked income 5th of 9, education 8th.
- **Infant sex (female):** OR 1.15 (1.01–1.31). Small pooled, but in India a marker of son-preference pressure — the *family reaction*, not the sex, is the exposure.
- **Breastfeeding problems:** not a clean risk factor; breastfeeding *support* reduces EPDS by 2.11 points (MD −3.18 to −1.04). A modifiable mediator, not a baseline predictor.
- **NICU admission:** repeatedly found in Indian samples but rarely separated from preterm birth and mode. Keep, expect collinearity. **Infant temperament:** measured after birth, unusable antenatally, reverse causation.

### 3.3 Ethically fraught or missingness-prone — flag these

- **IPV:** highest-value psychosocial predictor and highest-risk variable. Needs privacy, a trained interviewer, no family present, and a referral pathway. A shared hospital record can endanger the patient. Restricted table only.
- **Income:** very high non-response and heaping; often the husband's income. Prefer an asset/consumption index, or banded income with an explicit "don't know/refuse" option.
- **Caste/religion:** strong stratifiers but legally and politically sensitive, and the signal is largely mediated by income and support. Do not collect for a clinical model.
- **Prior psychiatric history:** high predictive value but missing when care came elsewhere (common — private psychiatrists). Also an insurance/employment discrimination risk if leaked.
- **Female infant / sex preference:** ethically loaded. Collect for care, but do not present as a modifiable "risk factor"; frame as family attitude.
- **Sleep:** predictive but self-report and confounded with night feeding — *caused by* the baby as well as by depression.
- **Partner data:** rarely collected, high missingness, yet relationship quality is one of the strongest predictors. Two partner-support items beat ten lab values.

---

## 4. Alternate label sources and what happens when you switch

| Label | What it measures | Agreement with others | Consequence for the model |
|---|---|---|---|
| **EPDS ≥13** | Current depressive symptoms, self-report | vs SCID: sens 0.66, spec 0.95 (Levis 2020) | High specificity, misses ~1/3 of MDD. Prevalence ~13–20%. |
| **EPDS ≥10/11** | Same, more sensitive | sens 0.81–0.85, spec 0.84–0.88 | Prevalence rises; PPV falls unless prevalence is genuinely high. |
| **PHQ-9 ≥10** | DSM symptom count, includes 3 somatic items | vs EPDS: r = 0.51–0.77 (median 0.59); κ = 0.22–0.46 | Almost identical operating characteristics to EPDS (pooled sens 0.84, spec 0.81, AUC 0.89; Wang 2021). But **different women are flagged**: 8.1% highly discordant in one 481-woman study. |
| **SCID / CIDI / MINI** | DSM/ICD diagnosis by structured interview | MINI is least concordant with semi-structured SCID | The best available reference standard, but expensive and not available at scale. MINI-based labels give different accuracy than SCID. |
| **ICD-10 F53.0 / F32–33 codes** | A clinician wrote a code | vs chart review: **sens 65–72%, PPV 90–93%, NPV 50–65%**; + pharmacy records → sens 98.3% | Coding captures treated/recognised cases only. Prevalence is a *treatment* prevalence (4–9%), not illness prevalence (15–20%). |
| **Administrative case definitions** | Billing/registry | sens **28–36%**, PPV ~90% (BMC Psychiatry 2014) | Highest specificity, lowest sensitivity. Fine for pharmacoepidemiology, terrible for screening. |
| **NLP on clinical notes** | Documented symptoms | Adds **29.6%** cases with no ICD code (BMJ Mental Health 2026) | Better recall, but label is "clinician wrote about it" — still not diagnosis. |

**The cross-label trap.** Training on EPDS≥13 and validating on SCID breaks two things:
1. **Prevalence shifts** (say 14% → 20%), so PPV rises and NPV falls at identical sensitivity/specificity; the calibration intercept moves and a calibrated model becomes miscalibrated.
2. **The case definition changes.** EPDS-positive/SCID-negative women (anxious, distressed, physically unwell) are errors in one framing and true cases in the other. AUC typically *drops* 0.05–0.10.

**Rules:** fix one primary label before looking at data; report the label's own sensitivity/specificity against a reference standard; never compare your AUC to a paper using a different label; if you switch, re-calibrate and report both prevalences.

---

## 5. Practical tabular ML guidance

### 5.1 Missingness

- **MCAR** rare in OPD data. **MAR** (missing given observed) is the working assumption — labs are ordered because a clinician suspected something, captured by other variables. **MNAR:** IPV, income, prior psychiatric history, substance use — missing *because of* the value.
- Complete-case analysis is the norm here and is usually wrong: it drops the sickest and most stigmatised. Check patterns by variable/site/outcome before imputing.

### 5.2 Imputation

- **MICE** is the default for mixed types. **Include the outcome** (Moons 2006, J Clin Epidemiol 59:1092) — omitting it biases imputed predictors toward the null.
- **m = 20–40** for 20–40% missingness; m=5 is too low. Report the fraction of missing information.
- **missForest** handles nonlinearity/interactions as a sensitivity analysis, but does not pool variance properly.
- **Impute inside each CV fold** — imputing once on the full dataset then cross-validating leaks and inflates AUC, a very common error in these papers.

### 5.3 Class imbalance

- At 15–20% prevalence you do **not** have an imbalance problem. Do nothing.
- **SMOTE/oversampling/undersampling worsen calibration without improving AUROC** (van den Goorbergh 2022, JAMIA 29:1525, PMID 35686364; replicated by Carriero 2025, Stat Med). The sensitivity gain is reproducible by moving the threshold on a calibrated model.
- Train unweighted → calibrate → choose threshold from decision-curve/clinical-cost analysis. If you use `scale_pos_weight`, recalibrate afterwards. Report AUROC **and AUPRC** (baseline = prevalence), sensitivity at fixed specificity, PPV/NPV.

### 5.4 Calibration

- Report **slope, intercept, Brier and a flexible calibration plot** (loess/spline), not just Hosmer-Lemeshow.
- **Platt scaling** for small calibration sets; **isotonic** needs ≥1,000 and can overfit below that. AUC 0.72 with perfect calibration is usable; AUC 0.80 with slope 0.6 is not (Van Calster 2019, BMC Med 17:230).

### 5.5 Trees vs logistic regression at small n

- **Below ~1,000–2,000 patients or ~100–200 events, penalised LR (ridge/lasso/elastic net) matches or beats tree ensembles** and is far more stable. "Modern modelling techniques are data hungry" (van der Ploeg 2014, BMC Med Res Methodol 14:137): ML needed ~200 events per candidate predictor to beat LR in simulation.
- If a tree model wins by <0.02 AUC internally, it will lose externally. **Default to elastic net; benchmark XGBoost, don't headline it.**

### 5.6 Validation design

- **Nested CV**: inner loop for hyperparameters/feature selection, outer for performance; or 1,000-rep bootstrap for optimism. Never tune on the test fold.
- Prefer **temporal** and **site-based** splits over random single-hospital splits, which measure memorisation of patients, not generalisation. Report TRIPOD+AI items: equation or code, calibration, missing-data handling, subgroup performance.

---

## 6. Sample-size reality check

### 6.1 Development (Riley criteria)

Riley 2019 (Stat Med, PMID 30357870) and Riley 2020 (BMJ 368:m441) replace "10 EPV" with three criteria: shrinkage ≥0.9, optimism in Nagelkerke R² ≤0.05, and precise estimation of overall risk. Implemented in `pmsampsize`.

Approximate requirement, **our calculation** (p=10–12, prevalence 0.20, Cox–Snell R² 0.05–0.10 ≈ c-statistic 0.70–0.75):

| Parameters | Prevalence | Anticipated R²cs | Minimum n | Events |
|---|---|---|---|---|
| 10 | 20% | 0.10 | ~850 | ~170 |
| 10 | 20% | 0.05 | ~1,750 | ~350 |
| 12 | 20% | 0.05–0.10 | ~1,000–2,100 | ~200–420 |
| 10 | 10% (coded-diagnosis label) | 0.05–0.10 | ~850–1,750 | ~85–175 |

**So: ~1,000–2,000 patients (200–400 events) to develop a defensible 10–12-variable model at 20% prevalence.** At 10% prevalence the same n gives half the events and an unstable model.

### 6.2 Validation

- **≥100 events and ≥100 non-events** is the minimum for a stable external AUC (Collins 2016, Stat Med 35:214) — **500 patients** at 20% prevalence.
- Precision (Hanley–McNeil, AUC≈0.70, 20% prevalence): **±0.05 needs ~150 events (~750 patients); ±0.03 needs ~400 events (~2,000 patients).**
- **Our realistic target:** 750–1,000 recruited women gives external validation at ±0.04–0.05; 1,200+ gives a defensible development cohort.

### 6.3 What this means for us

- 300 patients × 40 candidates produces a poster, not a model. Cut to 8–10 pre-specified predictors, pool sites, or use the cohort only for external validation.
- With "some real clinical records," the highest-value use is **external validation** of Clapp 2025 or Amit 2021 in an Indian OPD — publishable at n≈500–750, and more useful than another underpowered development study.

---

## 7. Data dictionary proposal (~40 variables, Indian hospital OPD)

**Collection burden:** L = from existing record/register (<2 min), M = one extra question (2–5 min), H = structured instrument or private interview (>5 min).
**Missingness risk:** L/M/H.

| # | Variable | Type | Source | Burden | Missing | Justification |
|---|---|---|---|---|---|---|
| 1 | Age | Continuous | Register | L | L | Non-linear risk; confounder |
| 2 | Education (years / level) | Ordinal | Interview | M | L | SES; ranked 8/9 in nuMoM2b |
| 3 | Household income (INR band/month) | Ordinal | Interview | M | **H** | Strong but non-response-prone |
| 4 | Asset/consumption index | Ordinal | Interview | M | M | Better than income in India |
| 5 | Employment status | Categorical | Interview | L | L | Financial stress proxy |
| 6 | Family type (nuclear/joint) | Binary | Interview | L | L | Support structure; Indian-specific |
| 7 | Rural/urban residence | Binary | Register | L | L | Service access, norms |
| 8 | Distance/travel time to facility | Continuous | Interview | M | M | Access; loss to follow-up |
| 9 | Smartphone/phone ownership | Binary | Interview | L | L | Follow-up feasibility |
| 10 | Marital status | Categorical | Register | L | L | Single/widowed/separated risk |
| 11 | Gravidity | Count | Register | L | L | Obstetric history |
| 12 | Parity | Count | Register | L | L | Inconsistent but standard |
| 13 | Prior miscarriage/stillbirth | Binary | Register | L | M | Grief, prior loss |
| 14 | Pregnancy intendedness | Binary/ordinal | Interview | M | M | OR 1.55; Class I evidence |
| 15 | ANC visit count | Count | Register | L | L | Engagement with care |
| 16 | Gestational age at delivery | Continuous | Register | L | L | Preterm pathway |
| 17 | Mode of delivery | Categorical | Register | L | L | Weak (OR 1.12) but expected |
| 18 | Preterm birth (<37 wk) | Binary | Register | L | L | OR 1.79 |
| 19 | Birthweight | Continuous | Register | L | L | Proxy for infant health |
| 20 | Infant sex | Binary | Register | L | L | Family reaction; **ethically loaded** |
| 21 | NICU admission | Binary | Register | L | M | Trauma, separation; collinear with preterm |
| 22 | Obstetric complications (GDM, PIH, PPH) | Binary set | Register | L | L | OR 1.28–1.59 |
| 23 | Anaemia (Hb <11 g/dL) | Binary | Lab | L | M | OR 1.53; very common in India |
| 24 | BMI (pre-pregnancy or early) | Continuous | Register | L | M | OR 1.30 |
| 25 | Thyroid (TSH) | Continuous | Lab | L | M | Thyroid autoimmunity RR 1.49 |
| 26 | Prior depression diagnosis | Binary | Interview/record | M | **H** | OR 3.09; strongest single predictor |
| 27 | Prior anxiety diagnosis | Binary | Interview/record | M | **H** | OR 2.64–7.07 |
| 28 | Prior psychiatric medication/treatment | Binary | Interview | M | **H** | Treatment history; stigma |
| 29 | Family history of psychiatric illness | Binary | Interview | M | **H** | OR 2.08 |
| 30 | Antenatal EPDS total | Continuous 0–30 | Instrument | H | M | Strongest modifiable-time predictor |
| 31 | Antenatal anxiety (GAD-7) | Continuous | Instrument | H | M | Distinct construct; OR 2.64–7.07 |
| 32 | IPV — any, past 12 months | Binary | Private interview | **H** | **H** | OR 2.5–4.1; **highest ethical risk** |
| 33 | Stressful life events (12 mo) | Count | Interview | M | M | OR 1.82 |
| 34 | Perceived social support (MSPSS) | Continuous | Instrument | H | M | OR 3.57 |
| 35 | Marital/relationship satisfaction | Ordinal (1–5) | Interview | M | M | RR 3.47 |
| 36 | Support from mother-in-law/family | Ordinal | Interview | M | M | Indian-specific; improved Chinese models |
| 37 | Sleep quality (PSQI or 1 item) | Continuous/ordinal | Instrument | M | M | OR 2.71; postpartum insomnia OR 5.69 |
| 38 | Breastfeeding status/problems | Categorical | Interview | M | M | Modifiable; support reduces EPDS 2.1 pts |
| 39 | Infant temperament (1–2 items) | Ordinal | Interview | M | M | Postnatal only; reverse causation risk |
| 40 | Tobacco/alcohol use | Binary | Interview | M | **H** | OR 3.67; stigma-driven under-report |
| 41 | Past-year healthcare visits | Count | Register | L | L | Help-seeking proxy (can leak label) |
| 42 | EPDS at 6–8 weeks (outcome) | Continuous 0–30 | Instrument | H | M | Primary label |

**Practical notes:** collect 1–9 and 11–25 from the existing obstetric record (near-zero burden). The interview-only items (14, 26–29, 32–40) are where the science and the ethics are. Budget 20–25 min for a private interview at recruitment plus 5 min at 6 weeks. Do not attempt all 42 — pre-specify ~12 for the model and collect the rest for secondary analyses.

---

## 8. What an honest clinical baseline looks like

### 8.1 Three baselines, all reported

1. **EPDS-only (not a model).** ≥13: sens 0.66 / spec 0.95 vs SCID; ≥11: 0.81/0.88 (Levis 2020). Indian pooled at ≥13: 88.9%/93.4% (BMC Psychiatry 2021), likely optimistic. This is the number to beat — a *rule* using the outcome instrument as its own input.
2. **Logistic regression, 8–12 pre-specified variables.** Prior depression, antenatal EPDS, antenatal anxiety, IPV, unplanned pregnancy, social support, marital satisfaction, sleep, preterm/NICU, income. Realistic **internal AUC 0.75–0.82; external 0.68–0.75**. Clapp's elastic net got 0.721 externally; an Indian OPD LR should land near 0.70–0.74.
3. **Gradient boosting.** Expect **+0.00 to +0.02 AUC** over LR internally, often **−0.01 to −0.03 externally** with worse calibration. Benchmark, not headline.

### 8.2 Realistic performance, with comparators

| Model type | Realistic external AUC | Evidence |
|---|---|---|
| EHR-only, coded-diagnosis label | 0.70–0.74 | Amit 2021 (0.72–0.74); Clapp 2025 without EPDS 0.647 |
| EHR + antenatal EPDS | 0.72–0.75 | Clapp 2025 (0.721) |
| Routine EHR → screen positivity | 0.60–0.64 | JAMA Netw Open 2024 |
| Prospective cohort, EPDS label, internal | 0.78–0.86 | J Transl Med 2025 (0.801/0.858); JMIR 2025 (0.849) |
| Administrative → psychiatric admission | 0.79–0.80 | Betts 2020; Khushi 2025 |

### 8.3 What counts as "good"

A clinical-only model is **good** if, on a genuinely held-out (temporal or site) sample:
- **AUROC ≥0.70** with 95% CI lower bound >0.65.
- **Calibration slope 0.85–1.15, intercept ±0.10**, Brier ≤0.10 at 15–20% prevalence.
- **Sensitivity ≥0.70 at specificity ≥0.80**, or PPV ≥25% at 90% specificity (Clapp: 28.8%).
- **NPV ≥0.90** — what makes it usable for "reassure and discharge."
- **Net benefit** above "screen everyone" and "EPDS alone" across 10–30% thresholds.
- **Subgroup AUC within 0.05** across language, education and site.

0.85 internal / 0.66 external is overfit. 0.72 with a calibration slope of 1.0 is publishable and useful.

---

## Implications for our project

- **Lead with a pre-specified 10–12 variable penalised logistic regression, not XGBoost.** At our n, LR is defensible; boosting is a benchmark, and a <0.02 internal win will not survive external validation.
- **Fix the label before touching the data.** Primary: EPDS ≥13 at 6–8 weeks; sensitivity analyses at ≥10/≥11 and, in a subsample, SCID/MINI. State the label's own sensitivity (0.66 at ≥13) — it caps our AUC.
- **Never use EPDS items as both feature and label at the same timepoint.** Antenatal EPDS → postnatal EPDS will dominate; report incremental AUC over EPDS alone, plus a clinical-only model *without* EPDS for a clean, non-circular claim.
- **Target ~750 women for external validation, ~1,200 for development.** At 300 with 40 candidates we have a poster. If recruitment is capped, validate Clapp 2025 or Amit 2021 in our OPD instead — publishable at n≈500–750 and more useful to the field.
- **Do not SMOTE.** At 15–20% prevalence, class weighting plus threshold tuning after calibration is correct; resampling breaks calibration and reviewers know it.
- **Impute with MICE, m=20–40, outcome included, inside each CV fold.** Complete-case analysis drops exactly the stigmatised, high-risk women who matter most.
- **Collect IPV and prior psychiatric history, but keep them in a restricted table** with a private-interview protocol and referral pathway — strongest predictors, most dangerous to leak.
- **Expect AUC 0.70–0.74 externally — that is success.** Frame the contribution as calibration, fairness and Indian validation, not a new SOTA AUC.
- **Report calibration, AUPRC, PPV/NPV at a fixed threshold, and subgroup performance by language/education/site.** Reviews criticise the absence of these; it is a cheap differentiator. **Budget the interview, not the model** — 25 minutes of trained-interviewer time per participant drives both signal and missingness.

---

### Evidence-quality caveats

- Some effect sizes come from umbrella-review tables (Front Public Health 2026; BJPsych Open 2026), not re-derived from primary papers; primaries are named in those tables. Where a source's CI is internally inconsistent (sleep disorder, CI printed as 1.72–2.32 around OR 2.36) we used the point estimate and flagged it.
- Indian EPDS validations are small (n=100–300; pooled n=1,003), mostly convenience samples, several without a blinded interviewer. Treat Indian pooled sensitivity/specificity as optimistic.
- Sample-size figures in §6 are **our calculations** from the Riley formulae, not printed values. Re-run `pmsampsize` with our prevalence and R² before writing a protocol.
- Zhang 2021 (0.937/0.886) and Wakefield 2023 (0.91) are almost certainly inflated by treatment-code labels; do not use as benchmarks for OPD screening.
