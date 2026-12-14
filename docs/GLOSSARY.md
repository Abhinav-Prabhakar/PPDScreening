# Glossary

For clinicians reading the technical documents, and engineers reading the
clinical ones.

---

## Clinical

| Term | Meaning |
|------|---------|
| **PPD** | Postpartum depression. In DSM-5-TR, a major depressive episode with peripartum onset (within 4 weeks of delivery); ICD-11 allows ~6 weeks; practice often uses 12 months. |
| **MDE** | Major depressive episode: ≥5 of 9 symptoms for ≥2 weeks, including low mood or anhedonia, with impairment. |
| **Baby blues** | Transient tearfulness and lability in the first 2 weeks; not a disorder; resolves without treatment. |
| **Postpartum psychosis** | Psychiatric emergency in the first 2 weeks; delusions, hallucinations, confusion; 1–2 per 1,000 births. |
| **EPDS** | Edinburgh Postnatal Depression Scale. 10 items, 0–30, 7-day recall, excludes somatic symptoms. A screen, not a diagnosis. |
| **PHQ-9** | Patient Health Questionnaire-9. 9 items, 0–27, maps to DSM symptoms; includes somatic items. |
| **GAD-7** | 7-item anxiety screen, 0–21. |
| **MINI / SCID** | Structured diagnostic interviews (MINI-Plus, SCID-5-RV) used as the reference standard. |
| **DSM-5-TR / ICD-11** | Diagnostic manuals. DSM uses "with peripartum onset"; ICD-11 uses codes 6E20/6E21. |
| **Severity** | Clinical judgement (mild/moderate/severe), informed by symptom count and functional impairment; not a single score. |
| **Anhedonia** | Loss of interest or pleasure. |
| **IPV** | Intimate partner violence. A strong PPD risk factor and a safety-critical disclosure. |
| **HBNC** | Home-Based Newborn Care: ASHA visits on days 3, 7, 14, 21, 28, 42. |
| **HBYC** | Home-Based Care of Young Children: visits at 3, 6, 9, 12, 15 months. |
| **ASHA** | Accredited Social Health Activist; community health worker and first contact. |
| **ANM** | Auxiliary Nurse Midwife; sub-centre clinical worker. |
| **AWW** | Anganwadi Worker; ICDS early-childhood worker. |
| **UPHC / PHC / CHC** | Urban Primary Health Centre / Primary Health Centre / Community Health Centre. |
| **DMHP** | District Mental Health Programme; district psychiatrist and team. |
| **Tele-MANAS** | National tele-mental-health helpline, **14416**, 24×7. |
| **NIMHANS** | National Institute of Mental Health and Neurosciences, Bengaluru. |

## Research and regulation

| Term | Meaning |
|------|---------|
| **IEC** | Institutional Ethics Committee. Must be DHR-registered (NAITIK). |
| **ICMR** | Indian Council of Medical Research; publishes the national ethics guidelines. |
| **CDSCO** | Central Drugs Standard Control Organisation; regulates medical devices, including software as a medical device. |
| **SaMD** | Software as a Medical Device. A tool with a medical intended use may need CDSCO classification. |
| **DPDP Act 2023** | Digital Personal Data Protection Act. Core duties apply from 13 May 2027. |
| **SPDI Rules 2011** | Older sensitive-data rules under the IT Act; still relevant in the transition. |
| **DSA** | Data-sharing agreement between the research team and a hospital. |
| **CTRI** | Clinical Trials Registry – India; observational studies can be registered prospectively. |
| **OSF** | Open Science Framework; used for pre-registration. |
| **TRIPOD+AI** | Reporting guideline for prediction models using AI (27 items). |
| **STARD** | Reporting guideline for diagnostic accuracy studies. |
| **PROBAST / PROBAST+AI** | Risk-of-bias assessment tool for prediction models. |
| **DECIDE-AI** | Reporting guideline for early live clinical evaluation of AI. |

## Machine learning

| Term | Meaning |
|------|---------|
| **AUROC** | Area under the receiver-operating-characteristic curve; discrimination across all thresholds. |
| **ΔAUROC** | Change in AUROC when a modality or model is added. The primary estimand of this project. |
| **Sensitivity / recall** | Proportion of true cases correctly identified. |
| **Specificity** | Proportion of non-cases correctly identified. |
| **PPV / NPV** | Positive / negative predictive value; depend on prevalence. |
| **Calibration** | Whether predicted probabilities match observed frequencies. A model can discriminate well and still be miscalibrated. |
| **Net benefit** | Decision-curve metric weighting true positives against false positives at a chosen threshold. |
| **Decision curve analysis** | Plots net benefit across threshold probabilities; shows clinical usefulness, not just accuracy. |
| **Conformal prediction** | Distribution-free method producing prediction sets with coverage guarantees; empty/multi-label sets can signal abstention. |
| **Abstention** | The model declines to give a risk estimate and refers to a clinician. A designed output, not an error. |
| **Modality** | A data type: clinical/tabular, audio, text, video. |
| **Late fusion** | Combine per-modality predictions rather than raw features. Robust to missing modalities. |
| **Availability-aware gating** | A fusion layer that takes a mask and quality vector, so missing modalities are handled explicitly. |
| **Leakage** | Information in training that would not be available at prediction time (e.g. same patient in train and test, interviewer prompts, EPDS items used as both input and label). |
| **Permutation control** | Shuffle labels; a valid pipeline should return ≈0.5 AUROC. |
| **Domain classifier** | A model that predicts site/device from features; high accuracy means the features encode nuisance, not depression. |
| **Nested cross-validation** | Outer loop estimates performance, inner loop tunes hyperparameters. |
| **Patient-level split** | All recordings from one participant stay in one fold. |
| **ASR** | Automatic speech recognition. WER (word error rate) is high for Kannada/Hindi clinical speech. |
| **WER** | Word error rate; 39–72% for Hindi and 54–98% for Kannada on real clinical audio in one 2025 audit. |
| **SSL** | Self-supervised learning (e.g. wav2vec 2.0, HuBERT, WavLM, Whisper). |
| **AU** | Facial action unit (FACS); a muscle movement, not an emotion label. |
| **SHAP** | Shapley-value feature attribution. Explains the model, not the disease. |
| **Counterfactual explanation** | "If this feature changed by X, the score would fall below threshold." |
| **Modality dropout** | Randomly zero a modality during training to teach robustness to missing data. |

## Study-specific shorthand

| Term | Meaning |
|------|---------|
| **Track A** | 12-month feasibility pilot, n=120–150, EPDS-primary. |
| **Track B** | 24-month validation study, n=550–750, interview-confirmed label. |
| **Silent phase** | No model output to clinician or participant; model evaluated retrospectively. |
| **v1** | Clinical + audio + text. Video excluded. |
| **v2** | Pre-registered video ablation, only if funded and justified. |
