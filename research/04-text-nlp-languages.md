# 04 — Text/NLP for PPD screening: languages, evidence, build ladder

**Scope.** Text signal in a multimodal PPD screener: transcribed answers to structured screening questions (English / Hindi / Telugu / Tamil / Kannada, often code-switched).

**Bottom line.** Text depression detection is real but small-effect. Pooled accuracy 0.80 is inflated by benchmark reuse, post-level labels and lexical shortcuts; the portable signal is **symptom content**, not pronoun counts. For short prompted multilingual interviews: a small supervised model on frozen multilingual embeddings, trained at PHQ-item level, with an LLM only as an audited feature extractor.

---

## 1. What is established

- I-talk: k=21, N=3,758 → **r = 0.13** (95% CI 0.10–0.16), unmoderated by gender or publication status (Edwards & Holtzman, 2017, *J Res Pers* 68:63–68, https://doi.org/10.1016/j.jrp.2017.02.005).
- Multi-lab replication, N=4,754, preregistered → **r = 0.10** [0.07, 0.13]; **largely vanishes controlling for negative emotionality**, so I-talk indexes general distress proneness (Tackman et al., 2019, *JPSP* 116(5):817–834, PMID 29504797).
- Depressed vs control: **d = 0.44** I-pronouns, **d = 0.72** negative-emotion, **d = −0.38** positive-emotion words (Tølbøll, 2019, *J Language Works* 4(2):39–59, https://tidsskrift.dk/lwo/article/view/117798). Student journal — directional only.
- **Absolutist words**: 63 forums, >6,400 members; anxiety/depression forums 1.45% absolutist words vs 0.97% controls (**d ≈ 3.1–3.2**), suicidal ideation 1.80% (**d ≈ 4.6**) (Al-Mosaiwi & Johnstone, 2018, *Clin Psychol Sci* 6(4):529–542, https://doi.org/10.1177/2167702617747074). Unit is the **forum**, not the person; aggregated rates do not survive translation to 20-word answers.
- **Sentiment/syntax**: negative-affect density and reduced positive affect are the most replicated lexical findings but small; syntactic complexity is **inconsistent in direction** [UNVERIFIED]. Typing latency is worse still: in 927 adolescents, greater symptoms tracked *faster* typing, and only distress–latency survived correction, **r = 0.07** (*JMIR Ment Health* 2023, https://mental.jmir.org/2023//e44986). Covariate, not feature.
- **Meta-analysis**: 123 studies, 131 estimates, 35,171 participants → **accuracy 0.80** (95% CI 0.76–0.83; 43 datasets, 40,983 samples), **AUC 0.79**, precision 0.78, recall 0.76, **balanced accuracy 0.71**, **I² = 98.4%** (Fisher et al., 2026, *npj Digit Med* 9:273, https://doi.org/10.1038/s41746-026-02448-1).
- Transformers **did not beat traditional classifiers** (both 0.81); lexicon 0.86, embeddings 0.84, hybrids 0.74. **Only text source moderated performance** (13.6% of variance): structured clinical interviews 0.84 > open-ended questions 0.75 > therapist–patient chat 0.70. 55.7% of studies used DAIC or a derivative.

---

## 2. Datasets

- **DAIC-WOZ**: 189 semi-structured interviews with a virtual interviewer, PHQ-8, transcripts/audio/video (Gratch et al., LREC 2014, https://dcapswoz.ict.usc.edu/). **E-DAIC**: 275 participants, participant-side transcripts only.
- Text-only: RoBERTa-large **F1 0.595** DAIC-WOZ, **0.680** E-DAIC; multimodal 0.643 / 0.840 (Gómez-Zaragozá et al., Interspeech 2025, https://www.isca-archive.org/interspeech_2025/gomezzaragoza25_interspeech.pdf). Not comparable across papers.
- **Benchmark audit (2026)**: all 275 E-DAIC subjects under LOSO, text+LLM **macro-F1 0.723**; on the official 56-person split the best CV config ranked **20th**, the official winner **41st** by CV, **top-3 overlap zero**, winner rank-1 in **32.3%** of bootstraps (https://arxiv.org/abs/2605.23977).
- **Interviewer leakage**: interviewer-turns-only models match or beat participant-only models on DAIC-WOZ, E-DAIC and ANDROIDS — our most relevant failure mode (https://arxiv.org/abs/2603.24651).
- **RSDD**: 9,210 verified self-reported diagnoses + 107,274 subreddit-matched controls, mental-health posts removed (Yates et al., EMNLP 2017, https://aclanthology.org/D17-1322.pdf); **RSDD-Time**: 598 temporally annotated posts (https://aclanthology.org/W18-0618/).
- **PRIMATE**: 2,003 r/depression_help posts labelled for PHQ-9 item answerability; crowd + clinician QC, κ 0.67→0.85 (Gupta et al., CLPsych 2022, https://aclanthology.org/2022.clpsych-1.12). **CLPsych 2015**: 477/477 age/gender-matched Twitter users.
- **Limits**: label = *past self-disclosed diagnosis*, not current severity; proxy-label noise verified only at the disclosure sentence; platform drift; **cross-dataset transfer fails** within task (Harrigian et al., Findings EMNLP 2020, https://aclanthology.org/2020.findings-emnlp.337.pdf); zero coverage of our five languages.

---

## 3. PPD-specific text work (2018–2026)

Thin, small-n, mostly English social media. We found **no peer-reviewed PPD text model validated on clinical interview transcripts in Hindi, Telugu, Tamil or Kannada** [UNVERIFIED — absence of evidence; searched ACL Anthology, PubMed, JMIR, arXiv].

- **Fatima et al. (2019)**, *Expert Systems* 36(4):e12409: Reddit PPD posts; MLP 91.7% "depressive content", 86.9% "PPD vs other depressive content" on ~21 threads — a cross-validation artifact.
- **Shatte et al. (2020)**: 67,796 posts from 365 **fathers**; best model topic-features-only, **recall 0.82**; label = shift in "at-risk" word usage, not EPDS (PMID 32915660).
- **Trifan et al. (2020)** / cross-eval (PMC8238472): 491 PPD posts + 991 controls. F1 **0.90** with depression words present, **0.66** after removal (0.36 for RSDD-transfer). Cleanest proof that PPD classifiers are keyword detectors.
- **JAMIA Open (2023)**: pregnancy subreddits, transformer pipeline, validated only via topic coherence (https://doi.org/10.1093/jamiaopen/ooad094).

**PPD validity threats:** post-level ≠ person-level; forum membership is itself a disclosure (selection); "PPD" string leakage; anxiety, sleep deprivation and infant-care stress are lexically indistinguishable; display rules suppress symptoms (South Asian "bounce back" norms, https://doi.org/10.1007/978-3-031-42283-6_18); no non-Western or longitudinal samples.

### Table 1. Representative studies

| Study | Population / language | n | Method | Result | Limitation |
|---|---|---|---|---|---|
| Edwards & Holtzman 2017 | Mixed, English | 3,758 (k=21) | Meta-analysis, LIWC I-pronouns | r = 0.13 [0.10–0.16] | Small; not depression-specific |
| Fisher et al. 2026 | 123 studies | 40,983 samples | Meta-analysis | Acc 0.80, AUC 0.79, I²=98.4% | Accuracy-dominated; DAIC reuse |
| Yates et al. 2017 (RSDD) | Reddit, English | 9,210 + 107,274 | CNN over user posts | Beats baselines; F1 modest | Self-reported past diagnosis |
| Gupta et al. 2022 (PRIMATE) | r/depression_help | 2,003 posts | Crowd + clinician PHQ labels | κ 0.67→0.85 | Re-annotation found false positives |
| Cross-eval PPD 2020 | Reddit PPD | 491 + 991 | Passive-aggressive, transfer | F1 0.90 → **0.66** after word removal | Proves lexical shortcut |
| Agarwal & Dhingra 2021 | Hinglish | 6.4k posts | IndicBERT | 98.54% (suicidal ideation) | Implausible; likely shortcut |

---

## 4. Multilingual and Indian-language NLP

- **MuRIL** (Khanuja et al., 2021, arXiv:2103.10730): 16 Indic languages + English, 237M params; MLM + TLM **plus transliterated/translated parallel data**, hence its Roman-script Hindi strength. Best cross-lingual transfer in IndicXNLI (https://aclanthology.org/2022.emnlp-main.755.pdf).
- **IndicBERT v2** (Doddapaneni et al., ACL 2023, https://aclanthology.org/2023.acl-long.693): 278M params, **24 languages**, IndicCorp v2 (20.9B tokens); best average on 17/20 languages in IndicXTREME. v1 (2020) is a 33.7M ALBERT — cheap but weak.
- **IndicBART** (Dabre et al., 2022, arXiv:2109.02903) and **IndicTrans2** (Gala et al., 2023, TACL, arXiv:2305.16307) are seq2seq/NMT systems for Indic languages — generation and translation only. **IndicSBERT** (MuRIL-based; 10 languages incl. Hindi, Telugu, Tamil, Kannada) beats LaBSE and mpnet-base on cross-lingual similarity (https://aclanthology.org/2023.paclic-1.16.pdf) — the pragmatic embedding baseline.
- **Code-switching is the default.** GLUECoS (Khanuja et al., ACL 2020, https://aclanthology.org/2020.acl-main.329): fine-tuning on code-switched data wins, but absolute performance lags badly (EN–HI NER 64.1 vs EN–ES 94.0). Don't language-ID-then-route — one utterance is often Hindi grammar + English nouns in Roman script. Normalise transliteration variants, keep Roman-script data, evaluate per mix-rate.
- **Transfer is partial and directional.** Semantic depression profiles replicate across German, Spanish, Italian, Russian, Chinese and Tagalog, with Chinese the exception for classification (Kruse et al., 2025, *PLOS Ment Health* 2(9):e0000438, https://doi.org/10.1371/journal.pmen.0000438). LLM transfer: AR→EN 0.793 vs **EN→AR 0.638** (2026, *Sci Rep*, https://doi.org/10.1038/s41598-026-64430-x). Assume English→Indic is the weak direction, though multilingual clinical transfer can work (German→E-DAIC zero-shot F1 0.74, https://aclanthology.org/2026.emnlp-main.2663.pdf).
- **The blocker is measurement.** LIWC-style dictionaries are English-validated; Indic equivalents are unvalidated translations that lose cultural nuance (EACL 2026 survey, https://aclanthology.org/2026.eacl-long.39.pdf). Hindi must choose among `मैं/मैंने/मुझे/मेरा`; Telugu/Tamil are **pro-drop**, so pronoun rates are near-zero. **Do not port LIWC counts.**
- **Validated Hindi/Telugu/Tamil clinical text work: essentially none.** Hinglish suicidal ideation: IndicBERT 98.54% vs ~60% for traditional classifiers on the same 6.4k posts (Agarwal & Dhingra, ICON 2021, https://aclanthology.org/2021.icon-main.14.pdf) — a leakage red flag. Best Indian multilingual work: 15,739 posts, multimodal fusion **F1 0.782** (2026, https://doi.org/10.1007/s10579-026-09953-5) — social media, not PPD.

---

## 5. The clinical-interview text problem

- **Length.** DAIC transcripts run 10–60 minutes; a PHQ answer is 5–40 words. Every replicated marker is a *rate over hundreds of tokens*; at 20 tokens, variance is noise — the 2026 meta-analysis flags "limited input text" as a likely ceiling.
- **Prompt dependence.** The question determines the lexicon. In DAIC, interviewer prompts alone classify near participant-text parity; in a fixed-item interview, prompt identity is *perfectly* confounded with item identity.
- **Label scarcity.** Total scores give one target per participant; item scores give 9–10. At n=300 that is 2,700–3,000 targets — unlearnable vs learnable.
- **Social desirability.** Fear of being judged a bad mother, family scrutiny and child-protective concern produce systematic minimisation, especially on guilt and self-harm — attenuating correlations and biasing thresholds.
- **ASR compounding.** Code-switched emotional speech degrades ASR; Llama-3.1 score-consistency ICC fell 0.82→**0.36** at 10% WER (arXiv:2605.09634).

**Recommendations.**
- **Item-level multi-task model**: shared encoder, 9–10 item heads + total head, masked loss.
- **Prompt conditioning**: concatenate a learned item embedding (or the question text) to the response embedding. Always report a **prompt-only baseline** (question text, constant answer).
- **Response-level pooling**: one embedding per (participant, item), attention-pooled across items — not a 9,000-token transcript; gives per-item evidence for clinicians.
- **Behaviour features** (word count, ASR confidence, speech rate) as covariates only; they confound with device and dialect.
- **LLM structured extraction**: per item, JSON `{evidence_span, polarity, confidence}` → small interpretable head, auditable via the span (MAE 2.91/2.86, PLOS Digit Health 2026, https://doi.org/10.1371/journal.pdig.0001205).
- **Never** train on translated English corpora and call it Hindi; translation is augmentation only.

---

## 6. LLMs: what the evidence supports

- GPT-4, 82 clinical interviews: **F1 0.73**, PHQ-8 **r = 0.71**; GPT-3.5 zero-shot 0.34 (*Speech Communication* 2024, https://www.sciencedirect.com/science/article/abs/pii/S0885230824000469). 55 German interviews vs student raters: GPT-4 / 4o **ICC 0.76 / 0.75**, 4o-mini 0.55 (Ohse et al., 2026, *CHB Reports* 21:100968, https://doi.org/10.1016/j.chbr.2026.100968).
- 100 DAIC-WOZ sessions: GPT-4o **binarised** PHQ-8 items 75.9% accuracy / F1 0.74; **Likert** severity only **48.9% accuracy, MCC 0.23** (PLOS Digit Health 2025, https://doi.org/10.1371/journal.pdig.0000943). Better at presence than severity.
- **Non-determinism**: 2,258 cases → **23.6% inconsistent classifications** across repeated calls; temperature 0.0 still 15.5% (Frontiers Psychiatry 2026, https://doi.org/10.3389/fpsyt.2026.1942164).
- **Prompt sensitivity**: performance is largely **insensitive to corrupted demo labels** — examples are formatting cues, not supervision; symptom-focused excerpts beat full transcripts by +0.13 to +0.41 CCC (Interspeech 2026, https://www.isca-archive.org/interspeech_2026/yu26_interspeech.pdf). Prompt language shifts the construct: Chinese vs English drops recall 0.466→0.428 with systematic under-estimation (arXiv:2603.06910).
- **Sycophancy**: when a PHQ-9 is recognisable, OpenAI models shift **2.4–11.9 points** toward the socially desirable pole (JMIR Form Res 2026, doi:10.2196/92057). **Hallucinated evidence**: inter-model keyword Jaccard 0.07–0.25 while score correlations reach 0.87 — models agree on the number, not the reason (arXiv:2605.09634). **Contamination**: assume DAIC memorisation.
- **Recommendation: feature extractor, never deployed model.** It cannot be calibrated or made deterministic enough for a threshold; errors are not span-auditable; it cannot be validated on 300 local participants without contaminating the benchmark. A frozen MuRIL + linear head matches it at n≈1,000 and is inspectable. Use it offline for silver item labels, evidence spans and explanations, with a 10–20% human audit.

---

## 7. Privacy and ethics

- **DPDP Act, 2023 (Act 22 of 2023)**, https://www.indiacode.nic.in/indiacode/bitstream/123456789/22037/1/a2023-22.pdf. Consent must be free, specific, informed and purpose-limited; legitimate uses include emergency and health services. No separate "sensitive data" category — a PPD disclosure carries the same duties but far higher breach harm.
- **Children**: under-18 (s.2(f)) needs verifiable parental consent (s.9(1)); the Fourth Schedule Part A exemption covers only *providing health services to the child*, **not research**. Duties and DPDP Rules 2025 apply from **13 May 2027**; penalties reach ₹200 crore.
- **Cross-border and deployment**: transfer permitted except to notified restricted countries (s.16). Prefer on-device ASR (Whisper.cpp / Vosk) + frozen encoder, with only derived scores and redacted spans leaving the phone; if cloud, use India region, no-retention API, DPIA and a deletion SLA.
- **De-identification**: names, husband/mother-in-law, hospital, village, phone and baby's DOB all appear and are re-identifying in combination. Indic NER + rules for phone/date + manual review; stable surrogates (`[NAME_1]`) preserve coreference; mapping key stays offline.
- **Clinical safety**: text must not be the suicide-risk net — separate rule + classifier crisis detector on every transcript, with human escalation, plus IEC/IRB approval, distress protocol, withdrawal and deletion, and a data-use agreement.

---

## 8. Recommended pipeline ladder

- **Rung 0 — TF-IDF + logistic regression (weeks 1–3).** Char 1–5-grams + word 1–2-grams, class weights. **200–500 labelled responses**; expect AUC 0.60–0.70. If it hits 0.90 you have keyword leakage.
- **Rung 1 — frozen embeddings + classical head (months 1–2).** IndicSBERT / LaBSE / mpnet-base / MuRIL mean-pooled → logistic regression, linear SVM or LightGBM, Platt/isotonic calibration. **300–800 responses**, CPU-feasible; expect AUC 0.68–0.78 — likely the production model.
- **Rung 2 — fine-tune MuRIL / IndicBERT v2 (months 2–5).** Multi-task item + total heads, prompt-conditioned input, LoRA, 5-fold **participant-level** CV. **1,000–3,000 item-level responses** (~120–350 participants × 9 items); 300–500 participants works with LoRA but gives wide CIs. Augment with IndicTrans2 back-translation, transliteration variants and ASR-noise injection — never on the test fold. Expect AUC 0.72–0.82 in-domain, **0.08–0.15 drop** on a new site/language.
- **Rung 3 — LLM-assisted extraction (months 4–7).** Offline: per-item JSON with evidence spans; audit a stratified 10–20% (target κ ≥ 0.7 vs clinician item ratings); train a small interpretable head. **100–200 audited transcripts** validate the extractor.

**Evaluation pitfalls.** Split by **participant, never by utterance** (utterance splits inflate AUC by 0.1+); use LOSO for small n and bootstrap CIs. Report **prompt-only and language-only baselines**, and evaluate **language- and site-held-out** with per-language n and AUC. Check **calibration** — AUC 0.80 with bad calibration is unusable at a fixed threshold. Report **sensitivity at fixed specificity** (e.g. 85%); accuracy misleads at 15–20% prevalence. Pre-register the threshold. Report performance at measured **ASR WER**. Run **shortcut ablations** (remove symptom vocabulary, shuffle item order, substitute neutral text) — performance should collapse.

---

## Implications for our project

- **Build the label schema first.** Collect PHQ-9 (or EPDS) **item-level** scores plus the verbatim answer per item. Nine targets per participant is the difference between n=300 being hopeless and workable.
- **Frame it as symptom extraction, not sentiment.** The portable signal is content (sleep, guilt, anhedonia, energy). Pronoun and absolutism counts are structurally broken in Hindi/Telugu/Tamil.
- **Start Rung 0 this month.** TF-IDF + logistic regression on 200–500 responses, with a prompt-only baseline and a word-removal ablation, tells us in two weeks whether the data contains learnable signal.
- **Default encoder: MuRIL or IndicSBERT**, not XLM-R or mBERT. One model, five languages, mixed input: don't route by detected language; normalise transliteration, keep Roman-script data, evaluate per language *and* per code-mix rate.
- **Never let an LLM produce the score.** Offline only: span extraction, silver labels, explanations, with a 10–20% clinician audit and reported kappa.
- **Audit prompt leakage explicitly.** Our items are fixed and known, so a model can score from question identity alone. Ship only models beating a prompt-only baseline by a pre-registered margin.
- **Plan for a 0.1 AUC drop** across site and language; size the pilot at ≥120 participants (200+ preferred) across two sites and five languages.
- **Privacy is a design constraint.** On-device ASR + encoder; Indic NER redaction before any network call; India-region processing; purpose-limited DPDP consent; separate crisis path with human escalation.
- **Write the limitations section now.** No validated Hindi/Telugu/Tamil/Kannada PPD text model exists; our contribution is the first clinically anchored, item-level, code-switched PPD text dataset in these languages.
