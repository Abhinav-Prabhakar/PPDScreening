# Data Dictionary — Clinical & Tabular Variables

**Version:** 0.1
**Scope:** core clinical/tabular dataset for the PPD study. Does not cover
audio/video/text features (those live in the feature-store spec).
**Source memo:** `research/05-clinical-tabular-ml.md`

**Principles**
- Collect from the existing obstetric record wherever possible (near-zero burden).
- Pre-specify ~12 variables for the model; collect the rest for secondary
  analyses only.
- Three variables are **restricted** (IPV, prior psychiatric history, income):
  stored in a separate table with stricter access, because a leak can endanger
  the participant.
- Never use EPDS items as both feature and label at the same timepoint.
- Every field has an explicit "declined" option. Blank is a data-entry error.

---

## 1. Identifiers and administration

| Field | Type | Coding | Source | Notes |
|-------|------|--------|--------|-------|
| `study_id` | string | `PPD-<site>-<seq>` | Generated | Never contains name/phone |
| `site_code` | categorical | e.g. `S01` | Assigned | Used for site-stratified validation |
| `visit` | categorical | `v1_index`, `v2_ref`, `v3_3mo`, `v4_6mo` | Assigned | |
| `date_index` | date | ISO 8601 | Record | Used for temporal splits |
| `consent_audio` | bool | 0/1 | Consent form | |
| `consent_video` | bool | 0/1 | Consent form | |
| `consent_training` | bool | 0/1 | Consent form | Secondary use of recordings |

---

## 2. Demographics and socio-economic status

| Field | Type | Coding | Source | Burden | Missing risk | Justification |
|-------|------|--------|--------|--------|--------------|---------------|
| `age_years` | int | 16–50 | Register | L | L | Non-linear risk; confounder |
| `education_level` | ordinal | 0 none, 1 primary, 2 secondary, 3 higher secondary, 4 graduate, 5 postgrad | Interview | M | L | SES; weak predictor |
| `income_band` | ordinal | 1 <₹10k, 2 ₹10–25k, 3 ₹25–50k, 4 ₹50k–1L, 5 >₹1L, 9 declined | Interview | M | **H** | Strong but non-response-prone; restricted |
| `asset_index` | ordinal | 0–10 household assets | Interview | M | M | Better than income in India |
| `employment` | categorical | 0 homemaker, 1 daily wage, 2 salaried, 3 self-employed, 4 other | Interview | L | L | Financial stress proxy |
| `family_type` | categorical | 0 nuclear, 1 joint, 2 extended, 3 other | Interview | L | L | Support structure; India-specific |
| `residence` | binary | 0 urban, 1 rural/peri-urban | Register | L | L | Service access, norms |
| `travel_time_min` | int | minutes to facility | Interview | M | M | Access; loss to follow-up |
| `phone_owned` | binary | 0 no, 1 yes | Interview | L | L | Follow-up feasibility |
| `marital_status` | categorical | 0 married, 1 single, 2 separated, 3 widowed | Register | L | L | Single/widowed risk |

---

## 3. Obstetric history

| Field | Type | Coding | Source | Burden | Missing risk | Justification |
|-------|------|--------|--------|--------|--------------|---------------|
| `gravidity` | int | count | Register | L | L | Obstetric history |
| `parity` | int | count | Register | L | L | Standard; weak/inconsistent |
| `prior_loss` | binary | miscarriage/stillbirth ever | Register | L | M | Grief, prior loss |
| `pregnancy_intended` | ordinal | 0 no, 1 ambivalent, 2 yes, 9 declined | Interview | M | M | OR 1.55 |
| `anc_visits` | int | count | Register | L | L | Engagement with care |
| `ga_delivery_weeks` | float | weeks | Register | L | L | Preterm pathway |
| `delivery_mode` | categorical | 0 vaginal, 1 assisted, 2 elective CS, 3 emergency CS | Register | L | L | Weak (OR 1.12) but expected |
| `preterm` | binary | <37 weeks | Register | L | L | OR 1.79 |
| `birthweight_g` | int | grams | Register | L | L | Proxy for infant health |
| `infant_sex` | binary | 0 male, 1 female | Register | L | L | Family reaction; ethically loaded — do not present as modifiable |
| `nicu_admission` | binary | 0/1 | Register | L | M | Trauma, separation; collinear with preterm |
| `obstetric_complication` | binary set | GDM, PIH, PPH, other | Register | L | L | OR 1.28–1.59 |
| `anaemia` | binary | Hb <11 g/dL | Lab | L | M | OR 1.53; common in India |
| `bmi` | float | kg/m² | Register | L | M | OR 1.30 |
| `tsh` | float | mIU/L | Lab | L | M | Thyroid autoimmunity RR 1.49 |

---

## 4. Psychiatric and psychosocial history (restricted subset)

| Field | Type | Coding | Source | Burden | Missing risk | Justification | Access |
|-------|------|--------|--------|--------|--------------|---------------|--------|
| `prior_depression` | binary | 0/1/9 unknown | Interview + record | M | **H** | OR 3.09 — strongest single predictor | **Restricted** |
| `prior_anxiety` | binary | 0/1/9 | Interview + record | M | **H** | OR 2.64–7.07 | **Restricted** |
| `prior_treatment` | binary | therapy or medication ever | Interview | M | **H** | Treatment history; stigma | **Restricted** |
| `family_history_mh` | binary | 0/1/9 | Interview | M | **H** | OR 2.08 | **Restricted** |
| `ipv_any_12mo` | binary | 0/1/9 declined | Private interview | **H** | **H** | OR 2.5–4.1; highest ethical risk | **Restricted, separate table** |
| `life_events_count` | int | 0–10 | Interview | M | M | OR 1.82 |
| `social_support_score` | float | MSPSS or 3-item | Instrument | H | M | OR 3.57 |
| `relationship_satisfaction` | ordinal | 1–5 | Interview | M | M | RR 3.47 |
| `family_support` | ordinal | 1–5 (mother-in-law/family) | Interview | M | M | India-specific |
| `sleep_quality` | ordinal | 0–3 or PSQI | Instrument | M | M | OR 2.71 |
| `breastfeeding_status` | categorical | 0 exclusive, 1 mixed, 2 formula, 3 difficulty | Interview | M | M | Modifiable; support reduces EPDS |
| `substance_use` | binary | tobacco/alcohol | Interview | M | **H** | OR 3.67; under-reported |

---

## 5. Index instruments

| Field | Type | Coding | Timing | Notes |
|-------|------|--------|--------|-------|
| `epds_total` | int | 0–30 | Index | Primary predictor; **not** the primary label |
| `epds_1` … `epds_10` | int | 0–3 each | Index | Store items for sensitivity analyses; do not use as 10 dummies |
| `epds_item10` | int | 0–3 | Index | **Safety flag: any >0 → same-day assessment** |
| `epds_anhedonia` | float | mean items 1–2 | Derived | Factor score |
| `epds_anxiety` | float | mean items 3–6 | Derived | Factor score |
| `epds_depression` | float | mean items 7–10 | Derived | Factor score |
| `phq9_total` | int | 0–27 | Index | Secondary; different women flagged |
| `gad7_total` | int | 0–21 | Index | Anxiety; distinct construct |
| `functional_impairment` | ordinal | 0 none, 1 mild, 2 moderate, 3 severe | Index | Study-specific, not validated |

---

## 6. Reference standard (separate CRF, blinded assessor)

| Field | Type | Coding | Notes |
|-------|------|--------|-------|
| `ref_interview` | categorical | MINI-Plus / SCID-5-RV | Record version |
| `ref_date` | date | ISO 8601 | Must be ≤14 days after index |
| `mdd_current` | binary | 0/1 | DSM-5-TR MDE, peripartum onset |
| `mdd_onset_window` | categorical | antenatal / 0–4 wk / 5–12 wk / 13–26 wk / 27–52 wk | Pre-specified |
| `severity` | ordinal | 0 none, 1 mild, 2 moderate, 3 severe | Clinical judgement per manual |
| `bipolar_screen` | binary | 0/1 | Lifetime mania/hypomania module |
| `psychosis_screen` | binary | 0/1 | Exclude from primary analysis |
| `gad_current` | binary | 0/1 | Comorbidity |
| `suicidal_ideation` | ordinal | 0 none, 1 passive, 2 active, 3 plan/intent | Independent of EPDS |
| `self_harm_history` | binary | 0/1 | Risk channel |
| `assessor_id` | string | coded | For IRR |
| `irr_double_rated` | binary | 0/1 | 10% sample |

---

## 7. Derived / analysis fields

| Field | Definition |
|-------|------------|
| `label_primary` | 1 if `mdd_current` = 1 and onset within pre-specified window and no bipolar/psychosis |
| `label_epds13` | 1 if `epds_total` ≥ 13 (secondary comparability label) |
| `label_epds10` | 1 if `epds_total` ≥ 10 (sensitivity analysis) |
| `availability_audio` | 1 if ≥4 of 6 tasks pass QC |
| `availability_video` | 1 if face detected in ≥80% frames |
| `availability_text` | 1 if transcript ≥50 participant words |
| `audio_snr_db` | estimated SNR |
| `voiced_fraction` | proportion of voiced frames |
| `face_detect_rate` | proportion of frames with a face |
| `transcript_words` | participant word count |
| `language_primary` | Kannada / Hindi / English / mixed |
| `code_switch_rate` | switches per 100 words (exploratory) |

---

## 8. Data quality rules

1. **Range checks** on every numeric field at entry (age 16–50, EPDS 0–30,
   GA 20–45 weeks, birthweight 500–6000 g).
2. **Logic checks**: `epds_total` equals sum of items; `preterm` consistent with
   `ga_delivery_weeks`; `parity` ≤ `gravidity`.
3. **Double entry** of EPDS and PHQ-9 for 10% of forms; discrepancy rate
   reported.
4. **Missingness report** by variable and site before any imputation.
5. **Restricted variables** stored in a separate encrypted table with a
   different access list; the analysis dataset uses a flagged indicator only
   where ethically permissible.
6. **No free-text identifiers** in the analysis dataset. Names, phone numbers
   and addresses live only in the linkage file held by the PI.

---

## 9. What we are deliberately not collecting

| Variable | Reason |
|----------|--------|
| Caste / religion | Legally and politically sensitive; signal mediated by income/support; not justified for a clinical model |
| Husband's occupation/income detail | High non-response, indirect, privacy risk |
| Infant temperament (for the primary model) | Measured after birth; reverse causation |
| DNA / biomarkers | Out of scope, no assay capacity, no added value at this stage |
| GPS location | Not needed; privacy risk |
| Social media handles | Not needed; privacy risk |

---

## 10. Mapping to source memo

The 42-variable table in `research/05-clinical-tabular-ml.md` §7 is the superset.
This dictionary selects and formalises the subset needed for the protocol:
- **Model variables (pre-specified, ~12):** prior depression, prior anxiety,
  antenatal EPDS (if available), IPV, unplanned pregnancy, social support,
  relationship satisfaction, sleep, preterm/NICU, income band, age, parity.
- **Everything else:** secondary/exploratory; collected where burden is low,
  otherwise omitted.
