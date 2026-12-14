# Experiment Plan — Incremental Value of Modalities

**Version:** 0.1 (to be pre-registered before main data collection)
**Owner:** ML lead
**Depends on:** `research/06-multimodal-fusion-explainability.md`,
`docs/surveys/04-labeling-protocol-workshop.md`

---

## 1. The one question this project exists to answer

> In postpartum women in India, does adding audio (and text, and video) to a
> strong clinical + questionnaire baseline improve identification of clinically
> diagnosed depression, by an amount that is statistically robust and
> clinically useful?

Everything else is secondary. If the answer is no, that is a publishable and
useful finding — provided the study was designed to detect it.

---

## 2. Hypotheses

| ID | Hypothesis | Direction | Primary test |
|----|-----------|-----------|--------------|
| H1 | Clinical + questionnaire baseline beats questionnaire alone | Positive | ΔAUROC |
| H2 | Adding audio beats the clinical + questionnaire baseline | Positive | ΔAUROC, Δnet benefit |
| H3 | Adding text beats clinical + questionnaire + audio | Positive | ΔAUROC |
| H4 | Adding video beats the best non-video model | Positive | ΔAUROC (equivalence margin ±0.03) — **exploratory v2 only** |
| H5 | Availability-aware gating maintains performance when a modality is missing | Non-inferiority | ΔAUROC within −0.02 |
| H6 | The model can defer ~20–30% of cases while retaining high PPV in the flagged group | Descriptive | Risk–coverage, PPV |

**H4 is deliberately framed as a test we expect to fail, and it is not part of
v1.** Video is excluded from the primary analysis: the best PPD result in the
literature did not use it, and detecting ΔAUC ≥0.03 would need 1,200–1,500
participants. Video is a pre-registered v2 ablation only.

---

## 3. Estimand

For each modality set S:

- **ΔAUROC(S)** = AUROC(baseline + S) − AUROC(baseline)
- **ΔNB(S)** = net benefit at the pre-specified threshold probability,
  over a clinically relevant threshold range
- Reported with **patient-clustered bootstrap 95% CI** (2,000 resamples) and a
  **permutation test** on the modality block.

Primary operating point: **sensitivity = 0.80**, with specificity and PPV
reported at that point. Rationale: screening favours sensitivity; the exact
trade-off will be confirmed with clinicians (see `docs/RESEARCH_QUESTIONS.md`
D4).

---

## 4. Baselines (all pre-specified)

| ID | Baseline | Contents |
|----|----------|----------|
| B0 | Prevalence only | No predictors; establishes the floor |
| B1 | EPDS alone | Total score, and item-level in a sensitivity analysis |
| B2 | Clinical only | Prior depression, IPV, parity, delivery mode, social support, income, education, age |
| B3 | Clinical + EPDS | The realistic standard of care, augmented |
| B4 | Clinical + EPDS + text | Text is expected to be the strongest media signal |
| B5 | Best single media modality + B3 | Tests whether one modality suffices |
| B6 | Clinical + EPDS + audio + text | **v1 primary candidate** — video excluded |

**B3 is the baseline every media claim must beat.** Beating EPDS alone is not
interesting; a good clinician already has EPDS.

**Non-circularity rule.** The baseline must not contain EPDS items if EPDS is
also the label. If the label is clinical diagnosis, EPDS may be a predictor.
This is decided in the labelling workshop and written into the pre-registration.

---

## 5. Data splits

1. **Patient-level split before any preprocessing.** All recordings from one
   mother stay in one fold. All visits from one mother stay in one fold.
2. **Nested cross-validation.** Outer 5-fold × 5 seeds for the estimate; inner
   3–5-fold for hyperparameters, early stopping, calibration and threshold.
3. **Locked test set.** 15–20% held out, touched once after everything freezes.
4. **External validation.** A second site, or at minimum a held-out language.
   DAIC-WOZ → E-DAIC is **not** external validation (all 189 participants
   overlap).
5. **Temporal validation** where follow-up data exist: train on earlier visits,
   test on later ones.

---

## 6. Sample size

Approximate requirements for detecting ΔAUROC with AUC₀ = 0.72, correlation
between models ≈ 0.8, α = 0.05 two-sided, power 0.80:

| Target ΔAUROC | Approx. n |
|---------------|-----------|
| 0.05 | ~320 |
| 0.03 | ~900 |
| 0.02 | ~2,000 |

At n ≈ 300 the study is powered only for **large** increments. The planned
validation cohort is **550–750 women**, giving ~100 interview-confirmed cases and
power for ΔAUROC ≥0.05. The pilot (120–150) is explicitly an **estimation**
study, not a hypothesis test.

Options if n is smaller than planned:
- pre-specify an **estimation** framing (report the CI, no significance claim);
- pre-specify **equivalence** for video and accept a wide margin;
- pool sites and languages with site as a random effect;
- extend recruitment rather than adding model complexity.

Use `pmsampsize` (Riley criteria) for the prediction-model development sample,
not 10 events per variable. A 20-parameter model at 25% prevalence typically
needs 500+ events.

---

## 7. Ablation matrix

Every row: identical folds, seeds, preprocessing, calibration and threshold rule.

| # | Model | Purpose |
|---|-------|---------|
| 1 | Tabular only | B2 |
| 2 | Text only | Isolated text signal |
| 3 | Audio only | Isolated audio signal |
| 4 | Video only | Isolated video signal |
| 5 | Tab + text | Pairwise |
| 6 | Tab + audio | Pairwise |
| 7 | Tab + video | Pairwise |
| 8 | Tab + text + audio | Primary candidate |
| 9 | Tab + text + video | Tests video without audio |
| 10 | Tab + audio + video | Tests video without text |
| 11 | All four, fixed-weight late fusion | Simple, transparent |
| 12 | All four, learned availability gate | Proposed model |
| 13 | All four, early concatenation, parameter-matched | Architecture control |
| 14 | Leave-one-modality-out | Contribution of each |
| 15 | **Noise-modality control** (phase-scrambled audio, shuffled frames, random text embeddings, same dimensions) | Detects capacity artefacts |
| 16 | **Label-permutation control** | Detects leakage |
| 17 | **Availability-stratified evaluation** (all-four / no-video / noisy-audio / short-text) | Real-world robustness |

**Rows 15–17 separate a credible paper from a leaderboard entry.** They are not
optional.

---

## 8. Leakage controls (mandatory)

- [ ] No interviewer turns in text models — only participant speech. Interviewer
      prompts alone yield ~0.90 F1 on DAIC-WOZ.
- [ ] No EPDS administration audio or transcript in media features.
- [ ] No file names, timestamps, site IDs, recording device or session order as
      features.
- [ ] No augmentation before splitting.
- [ ] No scaling/imputation fitted on the full dataset.
- [ ] Duplicate/near-duplicate detection across datasets before any transfer
      learning claim.
- [ ] Verify that a model cannot predict the label from metadata alone.

---

## 9. Metrics

**Primary:** AUROC, sensitivity at fixed specificity (and vice versa), PPV/NPV at
the operating point, net benefit.

**Secondary:** AUPRC (imbalanced), Brier score, calibration slope and intercept,
F1, confusion matrix at the operating point.

**Robustness:** performance by availability pattern, by language, by site, by
audio quality quartile, by education, by parity.

**Uncertainty:** 95% CIs everywhere. Report mean ± SD across seeds *and* pooled
out-of-fold predictions.

**Not primary:** accuracy (misleading under imbalance), NRI (unstable; avoid).

---

## 10. Statistical analysis

| Comparison | Test |
|-----------|------|
| Paired AUROC | DeLong (conservative) **or** likelihood-ratio test of the added block (preferred), plus bootstrap ΔAUROC |
| Calibration | Calibration curve, slope/intercept, Brier |
| Clinical utility | Decision curve analysis over a pre-specified threshold range |
| Subgroups | Stratified AUROC/sensitivity with CIs; interaction test where powered |
| Multiplicity | One primary comparison; all others secondary and Holm-corrected |

**One pre-specified primary comparison.** Full model vs B3 at sensitivity 0.80.
Everything else is secondary. A paper with 30 comparisons and no correction is
a red flag to reviewers.

---

## 11. Calibration, abstention and triage

Pre-registered bands (to be confirmed with clinicians):

| Probability | Output |
|-------------|--------|
| p < 0.15 | Routine follow-up; no additional action |
| 0.15 ≤ p ≤ 0.45 | **Insufficient information — clinician review** |
| p > 0.45 | Refer for assessment |

Report:
- deferral rate;
- PPV in the high band;
- risk–coverage curve;
- Mondrian conformal coverage by language and class.

Calibration set: ~100 patients reserved. Isotonic only if calibration n ≥ 500;
otherwise temperature scaling or Platt.

---

## 12. Explainability protocol

**Primary:** grouped permutation importance by modality block, with bootstrap CIs,
on held-out patients.

**Secondary:** SHAP for tabular features; counterfactual examples for the report.

**Banned from the main paper:** saliency/heatmap figures presented as
explanations. Attention maps are descriptive, not causal.

**Fidelity check:** deletion/insertion tests on the top-k features; if the
explanation does not change the prediction when removed, it is not an
explanation.

---

## 13. What would falsify the project

Write these down now so they cannot be rationalised later:

1. **No modality beats B3 with a CI excluding zero** → the media add nothing
   beyond questionnaire + clinical data. Report it.
2. **The noise control performs as well as the real modality** → the model is
   exploiting capacity, not signal. Stop and fix.
3. **Performance collapses under patient-level splitting** → leakage. Stop and
   fix.
4. **Performance is explained by audio quality, language or site** → not a
   depression signal. Report the confound.
5. **Labels cannot be collected reliably (κ < target)** → the study cannot
   proceed to modelling. Fix the labels first.

---

## 14. Pre-registration checklist

- [ ] Target condition and reference standard
- [ ] Inclusion/exclusion criteria
- [ ] Time window
- [ ] Primary estimand and primary comparison
- [ ] Sample size and power justification
- [ ] Splitting strategy
- [ ] All baselines and ablations
- [ ] Metrics and CIs
- [ ] Subgroups
- [ ] Missing-data handling
- [ ] Calibration and triage bands
- [ ] Stopping rules
- [ ] Analysis code repository (frozen before test-set access)
- [ ] Registration on OSF or CTRI (as applicable)

---

## 15. Engineering acceptance criteria

Before any result is reported:

- [ ] One command reproduces the full pipeline from raw data to tables
- [ ] Seeds fixed; deterministic where possible
- [ ] Data version hash recorded
- [ ] Model card written
- [ ] Dataset datasheet written
- [ ] All figures generated from code, not hand-edited
- [ ] Test set access logged with date and reason
- [ ] Code and de-identified features released where consent permits
