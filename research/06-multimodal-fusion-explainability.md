# 06 — Multimodal Fusion, Missingness, Uncertainty and Explainability for PPD Screening

**Scope.** State of the art and the rigour to prove each modality earns its place, for a team building audio + video + text + clinical-tabular PPD screening in Bangalore at n < 1000.

**Bottom line.** Fusion architecture is not where the wins are — data hygiene, label validity and evaluation design are. On DAIC-WOZ, 5 of 66 studies met minimal reproducibility standards, and without subject leakage the model did worse than predicting the mean (Danylenko & Unold, *Appl Sci* 2026, [doi:10.3390/app16010422](https://doi.org/10.3390/app16010422)). Realistic multimodal gains in clinical data are 0.02–0.09 AUC/Macro-F1. At n ≈ 300 only large increments are detectable; design for estimation, not a significance trophy. Calibration, abstention and decision curves will impress reviewers more than a bigger transformer.

---

## 1. Fusion taxonomy

| Family | Architecture | Data appetite | Failure mode | Evidence |
|---|---|---|---|---|
| Early | Concatenate features → one classifier | Low–moderate | Curse of dimensionality; high-dim audio drowns the rest; no missing path | MFM-Att MAE 3.18 trimodal, but V+T had better RMSE (3.18 vs 3.68), Fang 2023 |
| Late | One model per modality → calibrate → stack | Lowest | Correlated errors; no cross-modal interaction | Trimodal 0.532 vs text+imaging 0.446 Macro-F1, McNemar p=0.010, [doi:10.3390/bioengineering13091009](https://doi.org/10.3390/bioengineering13091009) |
| Tensor (TFN) | Outer product incl. uni/bimodal terms | High (params multiply) | Parameter explosion; trimodal (74.5) did **not** beat bimodal (75.2) in TFN's own ablation | Zadeh 2017, [D17-1115](https://aclanthology.org/D17-1115.pdf) |
| Gated unit (GMU) | Learned multiplicative gate | Low–moderate | Gate saturates early; unreadable gate values | Macro-F 0.541 vs concat 0.521, [arXiv:1702.01992](https://arxiv.org/abs/1702.01992) |
| Cross-modal attention | Directional pairwise attention | High; wants alignment | Attention read as explanation when it isn't | MulT 83.0 Acc-2 vs LF-LSTM 76.8, [P19-1656](https://aclanthology.org/P19-1656.pdf) |
| Multimodal transformer / MLLM | Joint or audio-LLM hybrid | Very high (10³–10⁵) | Overfits n<1000; modality dominance; hard to audit | Qwen2-Audio+vision F1 0.825, 7B params, 2×H200, [2026.findings-aacl.211](https://aclanthology.org/2026.findings-aacl.211.pdf) |
| MoE | Top-k routed experts per modality set | High | Router collapse; tail combinations under-trained | FuseMoE 48-IHM AUROC 81.03 vs TFN 78.76, MIMIC-IV, [arXiv:2402.03226](https://arxiv.org/abs/2402.03226) |
| Contrastive | CLIP-style paired alignment | Very high | With n<1000 negatives are speaker identity → shortcuts | [arXiv:2103.00020](https://arxiv.org/abs/2103.00020); clinical fusion [doi:10.1007/978-3-032-05182-0_28](https://doi.org/10.1007/978-3-032-05182-0_28) |

**Two shaping facts.** A 17-model MIMIC-IV/CXR benchmark found simple late fusion (AUPRC 0.489) within 0.006 of the best method (InfoReg 0.495) and above the best unimodal transformer (0.472); "information-density-aware training outperforms sophisticated cross-attention" ([arXiv:2602.23614](https://arxiv.org/abs/2602.23614)). And networks learn greedily from one modality — conditional utilisation stays imbalanced and the under-fitted modality hurts generalisation (Wu et al., ICML 2022, [PMLR v162](https://proceedings.mlr.press/v162/wu22d.html)). In PPD the strong modality will be text/tabular; audio and video will become decorative — precisely the "four models fused" trap.

---

## 2. Multimodal depression detection: what won, by how much

| Method | Fusion type | Dataset | Result | Notes |
|---|---|---|---|---|
| C-CNN (2018) | Feature | DAIC-WOZ | MAE 3.67; F1 0.743 | Standard reference |
| MT-DLC-CombAtt (2019) | Feature+attn | DAIC-WOZ | RMSE 4.24, MAE 3.29 | Best of its era |
| DDFN (2022) | Decision | DAIC-WOZ | Acc 0.938, F1 0.890 | No CI reported |
| MFM-Att (2023) | Feature | DAIC-WOZ | MAE 3.18, RMSE 3.68 | V+T RMSE better (3.18) |
| MTC-Former (2026) | Hier. cross-modal | DAIC / E-DAIC | MAE 3.03 / 3.11 | No external cohort |
| Trimodal late (2026) | Late, leakage-free | DAIC n=180 | Macro-F1 0.532±0.041 | +27–33 pp if leakage allowed |
| AVEC'19 baseline | Score averaging | E-DAIC | RMSE 6.37, CCC 0.111 | Mean predictor 5.73 |
| AVEC'19 winner | **Text only** | E-DAIC | CCC 0.67, RMSE 4.73 | Text beat every fusion entry |
| PPD acoustic+linguistic (2026) | Late/regression | n=275 | AUC 0.886; sens 84.4/spec 76.9; MAE 3.42 | 44% positive rate inflates PPV |
| PPD voice+risk (2026) | Feature | n=64 | AUC 0.871 vs voice-only, **p=0.147** | The null you should expect |
| EHR-only PMAD (2024) | Tabular | Cedars-Sinai | AUROC 0.610–0.635 | Clinical baseline is weak |

**Honest reading.**
- MAE 3.0–3.7 looks good only against a mean predictor at 4.74 with PHQ-8 SD 5.75 (AVEC 2017, [PDF](https://d-nb.info/1248485130/34)) — roughly R² 0.2–0.35. A weak-to-moderate signal, not a diagnosis.
- Almost nobody tests fusion against the best single modality with a paired CI. The two that do are sobering: p=0.147 for voice+risk; +0.086 Macro-F1 (p=0.010) for trimodal fusion *after* removing leakage worth 27–33 points.
- **Benchmark contamination.** All 189 DAIC-WOZ participants reappear in E-DAIC byte-identically; a leaky E-DAIC→DAIC-WOZ protocol gave AUROC 0.797 vs 0.569 de-duplicated (Δ +0.227, 95% CI +0.106–0.372) (PMID 42601029). E-DAIC is not external validation.
- **Prompt leakage.** 0.90 F1 is achievable using only the interviewer's prompts — models detect the section where mental-health questions are asked (Burdisso & Villatoro-Tello, [2024.clinicalnlp-1.8](https://aclanthology.org/2024.clinicalnlp-1.8/)). Never feed interviewer turns, or the EPDS administration itself.
- **Label validity.** DAIC-WOZ is PHQ-8 self-report, not diagnosis, so "detectors" may detect general distress ([doi:10.1145/3747327.3763034](https://doi.org/10.1145/3747327.3763034)). Indian EPDS pooled sens/spec is 88.9%/93.4% at ≥13, PPV ≈72% at 22% prevalence ([doi:10.1186/s12888-021-03190-6](https://doi.org/10.1186/s12888-021-03190-6)). That caps your achievable AUC — say so.

---

## 3. Missing-modality robustness in a Bangalore clinic

- **Modality dropout (train-time).** Zero a modality with p ≈ 0.1–0.3. Cheapest robustness; standard (survey: [arXiv:2409.07825](https://arxiv.org/abs/2409.07825)). Teaches coping, not awareness of what is missing.
- **Masked / availability-aware training.** Pass an explicit mask + quality vector; exclude missing tokens from attention and gradients ([arXiv:2605.12031](https://arxiv.org/html/2605.12031)). Highest-value engineering choice here.
- **Modality-specific encoders + availability-aware gating.** Each encoder trained on its own subset; a small gate consumes `[mask, quality]`. Debuggable, degrades gracefully. Enforce the invariant that adding a modality must not reduce accuracy (SimMLM, ICCV 2025, [PDF](https://openaccess.thecvf.com/content/ICCV2025/papers/Li_SimMLM_A_Simple_Framework_for_Multi-modal_Learning_with_Missing_Modality_ICCV_2025_paper.pdf)).
- **Imputation / reconstruction.** Attractive (SMIL, M3Care, HEALNet) but hallucinating a face or voice for a woman who refused video is an ethics and regulatory problem. Impute *features*, never *modalities*.

**Design for:** video refusal (purdah, acne, fatigue, no private room), fan/communal noise, ASR failure on code-mixed Kannada/Hindi/Tamil. Report performance **stratified by availability pattern**, or the model looks fine because 70% of patients had everything.
---

## 4. Uncertainty and abstention

- **Calibration first.** Temperature scaling on a held-out split (Guo 2017, [arXiv:1706.04599](https://arxiv.org/abs/1706.04599)); isotonic only with ≥500 points. Report slope/intercept and a smooth calibration curve — calibration is "the Achilles heel" (Van Calster, *BMC Med* 2019, [doi:10.1186/s12916-019-1466-7](https://doi.org/10.1186/s12916-019-1466-7)).
- **Conformal prediction.** Split conformal gives distribution-free coverage for prediction *sets*; empty or multi-label sets are a principled abstention signal ([arXiv:2107.07511](https://arxiv.org/abs/2107.07511)). Use **Mondrian (language- and class-conditional)** conformal so coverage holds for Kannada vs Hindi vs English; a Mondrian variant cut a gender coverage gap to 1.4 pp in sepsis triage ([doi:10.1038/s41598-026-40637-w](https://doi.org/10.1038/s41598-026-40637-w)).
- **Caveat to cite.** Guarantees hold at any calibration size, usefulness does not: small calibration sets give highly variable conditional coverage ([S0933365726001144](https://www.sciencedirect.com/science/article/pii/S0933365726001144)). At n≈300, budget ~100 for calibration.
- **Selective classification.** Report the risk–coverage curve, not one operating point (Geifman & El-Yaniv 2017; Kompa, [doi:10.1038/s41746-020-00367-3](https://doi.org/10.1038/s41746-020-00367-3)).
- **Evidential deep learning.** Single-pass Dirichlet uncertainty ([arXiv:1806.01768](https://arxiv.org/abs/1806.01768)); good for OOD and vacuous-evidence abstention, but not calibrated out of the box.
- **Operational rule.** Three pre-registered bands: p<0.15 routine follow-up; p>0.45 refer; 0.15–0.45 "**insufficient information — refer to clinician**". Report deferral rate and PPV in the high band. Cost-aware deferral roughly halved retained-case error at 80% coverage in sepsis.

---

## 5. Explainability a psychiatrist would accept

- **They don't want heatmaps.** They want: which modality drove this, what would change the answer, how often the model is wrong, and when to distrust it (Tonekaboni, ML4H 2019, [PMLR v106](https://proceedings.mlr.press/v106/tonekaboni19a/tonekaboni19a.pdf)).
- **Modality-level contribution is the defensible unit.** Grouped permutation importance on held-out patients (permute the whole audio block, threshold fixed) with bootstrap CIs. The leakage-free DAIC study did exactly this: imaging largest ΔAUC (0.057), text largest ΔMacro-F1 (0.039).
- **SHAP** ([arXiv:1705.07874](https://arxiv.org/abs/1705.07874)) is fine for tree models on engineered features; it explains the model, not the depression, and correlated features distort it.
- **Integrated gradients** ([arXiv:1703.01365](https://arxiv.org/abs/1703.01365)) needs a baseline; "silence" vs "mean spectrum" changes audio attributions. Defensible per feature group, not per waveform.
- **Attention rollout** ([arXiv:2005.00928](https://arxiv.org/abs/2005.00928)) is descriptive. Different attention distributions give identical predictions (Jain & Wallace, [N19-1357](https://aclanthology.org/N19-1357.pdf)); the rebuttal only claims plausibility (Wiegreffe & Pinter, [D19-1002](https://aclanthology.org/D19-1002.pdf)). Debug view only.
- **Saliency fails fidelity tests.** Model-randomisation sanity checks ([arXiv:1810.03292](https://arxiv.org/abs/1810.03292)); localisation AUPRC 0.024–0.224 vs 0.404 for a segmentation net ([doi:10.1148/ryai.2021200267](https://doi.org/10.1148/ryai.2021200267)); low sensitivity to perturbation (PSC ≤0.25, [doi:10.1148/ryai.220221](https://doi.org/10.1148/ryai.220221)).
- **Counterfactuals are the most clinician-legible output** — "if pause ratio fell 0.31→0.18 and speech rate rose 15%, score drops below threshold" — but must be plausible and action-constrained ([arXiv:1711.00399](https://arxiv.org/abs/1711.00399); [doi:10.1145/3677119](https://doi.org/10.1145/3677119)). They cut over-reliance on wrong AI outputs by 21% vs salient-feature explanations (CSCW 2023, [doi:10.1145/3610218](https://doi.org/10.1145/3610218)).
- **The uncomfortable finding.** Adding explanations did **not** improve clinicians' error (MAE 15.7→14.3, p=0.6); predictions alone did (23.5→15.7, p=0.008) ([doi:10.1038/s41746-025-02023-0](https://doi.org/10.1038/s41746-025-02023-0)). XAI raises trust (JMIR AI 2024, [doi:10.2196/53207](https://doi.org/10.2196/53207)) — including trust in wrong advice. Ghassemi et al. call current XAI a "false hope" for patient-level decisions and argue validation is the real transparency (Lancet Digit Health 2021, [doi:10.1016/S2589-7500(21)00208-9](https://doi.org/10.1016/S2589-7500(21)00208-9)).
- **Therefore:** lead with calibration plots, decision curves, subgroup tables and modality-contribution bars; SHAP and counterfactuals are secondary. Never claim causal insight from an attribution map.

---

## 6. Evaluation methodology

- **Patient-level splits before anything** — before windowing, augmentation, scaling, threshold tuning. Pre-split MixUp inflated Macro-F1 by 27–33 pp on DAIC-WOZ. Two visits from one participant go in the same fold.
- **Nested CV.** Outer 5-fold × ≥5 seeds for the estimate; inner 3–5-fold for hyperparameters, early stopping, calibration, threshold. Report mean±SD *and* pooled out-of-fold predictions.
- **External validation** at another hospital, or at minimum another language/site. DAIC→E-DAIC is not external (189/189 overlap).
- **Prospective silent-mode deployment** to measure real availability, refusal, ASR failure and alert burden.
- **Reporting:** TRIPOD+AI, 27 items ([doi:10.1136/bmj-2023-078378](https://doi.org/10.1136/bmj-2023-078378), PMID 38626948); STARD 2015 for diagnostic accuracy ([doi:10.1136/bmj.h5527](https://doi.org/10.1136/bmj.h5527)); PROBAST for bias.
- **Clinical utility:** decision curve analysis / net benefit over a pre-specified threshold range (Vickers & Elkin 2006, [doi:10.1177/0272989X06295361](https://doi.org/10.1177/0272989X06295361); tutorial [doi:10.1186/s41512-019-0064-7](https://doi.org/10.1186/s41512-019-0064-7)). AUC can rise while net benefit falls.
- **Fairness:** pre-register language, education, parity, site, audio quality. Report AUROC, sensitivity at fixed threshold and calibration slope per subgroup with CIs. Fusion does not automatically improve fairness; missingness amplified racial gaps in CareBench.
- **Statistics:** DeLong for paired AUC (Biometrics 1988;44:837-45, PMID 3203132), but it is markedly conservative and low-powered versus a likelihood-ratio test of the added block ([1471-2288-11-13](https://bmcmedresmethodol.biomedcentral.com/articles/10.1186/1471-2288-11-13)). Prefer LR test + bootstrap ΔAUC + Δnet benefit; avoid NRI ([doi:10.1148/radiol.222343](https://doi.org/10.1148/radiol.222343)).
- **Multiplicity:** one pre-specified primary comparison (full model vs baseline at sensitivity 0.80); everything else secondary and Holm-corrected.

---

## 7. The incremental-value experiment

**Estimand.** ΔAUROC and Δnet benefit of *baseline + modality set S* vs *baseline*, at a pre-specified operating point, with patient-clustered bootstrap CIs (2,000 resamples) and a permutation test on the modality block.

**Baseline must be strong and non-circular.** Prior depression/antidepressants, parity, delivery mode, birth weight, IPV, social support, income, education, age. Never include EPDS items or anything from the interview that produced the media — that is the PPD analogue of prompt leakage.

**Sample size** (our calculation; AUC₀=0.72, r≈0.8, α=0.05 two-sided, 80% power; verify by simulation):

| Target ΔAUC | n required |
|---|---|
| 0.05 | ~320 |
| 0.03 | ~900 |
| 0.02 | ~2,000 |

At n=300 you are powered only for ΔAUC ≥ 0.05. Below that, report the estimate and CI and write "not powered to detect a small increment". For development itself use Riley's criteria via `pmsampsize`, not 10 EPV ([doi:10.1136/bmj.m441](https://doi.org/10.1136/bmj.m441)) — a 20-parameter model at 25% prevalence typically needs 500+ events.

**Ablation matrix** (identical folds, seeds, calibration):
1. Tabular only · 2. Text only · 3. Audio only · 4. Video only · 5. Tab+text · 6. Tab+audio · 7. Tab+video · 8. Tab+text+audio · 9. Tab+text+video · 10. Tab+audio+video · 11. All four, fixed-weight late · 12. All four, learned gate · 13. All four, early concat (parameter-matched control) · 14. Leave-one-modality-out · 15. **Noise-modality control** (phase-scrambled audio, same dims) · 16. **Label-permutation control** · 17. **Availability-stratified evaluation** (all-four, no-video, noisy-audio).

Rows 15–17 separate a credible paper from a leaderboard entry.

---

## 8. Recommended architecture

**Two stages, nothing end-to-end.**

*Stage A — encoders with strong priors.*
- Tabular: LightGBM, monotone constraints where clinically justified; keep missingness indicators (missingness is informative).
- Text: frozen multilingual encoder (LaBSE/MuRIL-style, or IndicBERT) + linear probe; participant turns only.
- Audio: eGeMAPS/COVAREP summary stats (mean, SD, pause ratio, F0 range) + frozen WavLM/HuBERT embedding mean-pooled over voiced frames; SNR and voiced-frame fraction as quality covariates.
- Video: OpenFace AUs, head pose, gaze, blink rate → session summary stats. Do not train a video CNN on 300 participants.

*Stage B — availability-aware late fusion.* Per-modality calibrated probabilities + mask + quality vector → logistic stacking with ≤20 parameters, trained with modality dropout, evaluated on every availability pattern. Refuse to fuse when fewer than two modalities are present or all quality covariates sit in the bottom decile.

**Why it beats a giant transformer at n<1000.**
1. **Parameter-to-event ratio:** a 7B or even 1M-param head is unidentifiable at n=300; pretrained encoders already carry the priors.
2. **Modality dominance:** end-to-end training collapses onto text and starves audio/video; late fusion prevents one gradient starving another (Wu 2022).
3. **Missingness is native:** a joint transformer must be specially masked and still degrades — ~75% of ICU stays lacked the paired modality, and unhandled models fell below unimodal baselines (CareBench 2026).
4. **Auditability:** each modality's contribution is a probability you can ablate, calibrate and explain.
5. **Evidence:** late fusion is within noise of the best complex method in a 17-model clinical benchmark, and it produced the one significant fusion gain in leakage-free DAIC-WOZ.

Build the transformer later, as a comparison, once n > 2,000 and the late-fusion baseline is locked.

---

## 9. What would make this publishable

| Claim | Supporting experiment | Likely objection |
|---|---|---|
| First leakage-free four-modality PPD screener in an Indian cohort with availability-aware fusion | Pre-registered protocol; participant-level nested CV; TRIPOD+AI; full ablation matrix; noise + permutation controls | "Yet another fusion paper" — the gate and the leakage audit must be the contribution, not the modality count |
| Audio adds incremental value beyond clinical + text | Pre-specified ΔAUROC/Δnet benefit, clustered bootstrap CI, LR test, noise-audio control, SNR strata | Underpowered; effect may be ASR quality, not depression |
| Video adds nothing — and we say so | Same machinery, equivalence framing (CI within ±0.03) | Negative results need a pre-registered margin and adequate power |
| Gating holds up when video is refused | Availability-stratified evaluation; simulated refusal 0–80% | Simulated ≠ real refusal; needs silent-mode data |
| Selective prediction safely defers ~25% | Pre-registered triage bands; risk–coverage curve; Mondrian conformal by language | Deferral depends on prevalence; must report PPV in the high band |
| Modality explanations are faithful | Deletion/insertion and grouped-permutation fidelity tests | Saliency ≠ causal explanation; do not overclaim |

**Minimum package:** pre-registration + TRIPOD+AI checklist + participant-level nested CV + external or cross-lingual validation + calibration plot + decision curve + subgroup table with CIs + full ablation matrix + code. Without external validation, target a methods venue and put "development and internal validation" in the title.

---

## Implications for our project

- **Do not lead with fusion.** Lead with the leakage-free, availability-aware evaluation; that is the actual gap. The 536-paper DAIC-WOZ audit (5 reproducible) is your motivation paragraph.
- **Fix the label before the model.** Pre-register EPDS ≥10 vs ≥13 vs clinical interview, report the reference-standard ceiling, and use language-specific cutoffs (validated Indian versions range 9–13) — one global threshold is a fairness bug.
- **Build a strong clinical baseline first** (prior depression, IPV, parity, social support, delivery mode). Every claim is "incremental over this"; a weak baseline invites attack.
- **Expect text ≫ audio > video.** Plan to report video as null or conditional rather than forcing it into the headline; the AVEC 2019 winner was text-only.
- **Ship the two-stage design:** frozen encoders + calibrated heads + ≤20-parameter availability-aware gate + modality dropout.
- **Instrument availability and quality from day one** (SNR, voiced fraction, face-detection rate, transcript length, language, device). The gate needs them and the stratified evaluation is the paper.
- **Pre-register triage bands and report risk–coverage plus PPV** in the high band. "Insufficient information — refer to clinician" must be a designed output, not an error case.
- **Power the study before collecting.** At n=300 you can only detect ΔAUC ≥0.05: enlarge the cohort, pre-specify an estimation/equivalence framing, or accept a descriptive incremental claim.
- **Ban saliency figures from the main paper.** Use grouped permutation importance with CIs, calibration plots, decision curves and validated counterfactuals.
- **Lock 15–20% as a test set** touched once after everything freezes, then start cross-lingual validation before writing up.
