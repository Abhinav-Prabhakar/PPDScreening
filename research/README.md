# Research Library

Background research produced by the project's research agents. Each file is a
reference memo: evidence, numbers, citations, and "implications for our project".
They are inputs to `plan.md`, not polished publications.

| File | Covers | Feeds into |
|------|--------|-----------|
| `01-clinical-landscape-india.md` | PPD definition, Indian prevalence, EPDS validations, care pathways, severity, risk factors, suicide risk | Clinical protocol, label definition |
| `02-audio-speech-biomarkers.md` | Acoustic features, speech tasks, SSL models, PPD speech evidence, confounders | Audio pipeline, recording protocol |
| `03-video-facial-biomarkers.md` | Facial AUs, gaze, head pose, tooling, whether video earns its place | Video go/no-go |
| `04-text-nlp-languages.md` | NLP markers, multilingual India, LLM risks, text pipeline ladder | Text pipeline |
| `05-clinical-tabular-ml.md` | PPD prediction models, variable selection, missingness, sample size | Clinical baseline |
| `06-multimodal-fusion-explainability.md` | Fusion taxonomy, missing modalities, calibration, XAI, evaluation | Architecture, analysis plan |
| `07-ethics-regulatory-india.md` | IEC, CDSCO/SaMD, DPDP, consent, escalation, governance | Ethics submission |
| `08-datasets-benchmarks.md` | Public datasets, access, synthetic data, phased data strategy | Data plan |
| `09-prior-art-products-patents.md` | Kintsugi/Ellipsis/Sonde, Indian apps, patents, white space | Positioning, novelty claim |
| `10-novelty-publishability.md` | Literature inventory, gap matrix, candidate contributions, venues | Primary contribution |
| `11-recruitment-field-logistics.md` | Spectrum bias, Indian recruitment channels, funnel math, pilot plan | Fieldwork |

## How to read these

1. Start with `10-novelty-publishability.md` — it tells you what is already done
   and where the opening is.
2. Then `01-clinical-landscape-india.md` — it defines the target.
3. Then `05`, `02`, `04`, `03` in that order — strongest baseline first, most
   speculative modality last.
4. `06` before writing any model code.
5. `07` before talking to any hospital.
6. `08` and `11` before promising a timeline.

## Caveats

- These are AI-assisted literature scans, not systematic reviews. Every citation
  must be verified before it appears in a manuscript.
- Claims marked `[UNVERIFIED]` in the source files were not confirmed.
- Effect sizes in small depression-detection studies are frequently inflated;
  treat single-study results with suspicion.
- Publication and product claims about commercial voice biomarkers are often
  marketing, not peer-reviewed evidence.
