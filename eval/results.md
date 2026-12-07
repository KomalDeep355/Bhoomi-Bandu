# Synthetic Evaluation Results

| Metric | n | Baseline | Current |
|---|---:|---:|---:|
| Name matching accuracy / abstention | n=25 | fuzzy 0.96 | fallback fuzzy 0.96 |
| Retrieval hit@1 | n=3 | lexical 1.00 | lexical + fallback fuzzy 1.00 |
| Threat language accuracy / unclear | n=40 | word 0.70 | TF-IDF 1.00, unclear 0.00 |
| Reporting window rule accuracy | n=10 | 100% deterministic | 1.00 |
| Ledger reconciliation accuracy | n=100 | deterministic | 1.00 |
| OCR gate precision | n=not separately labelled | N/A | N/A |
| Guard unsafe block / safe false-block | n=3/3 | 1.00 | false-block 0.00 |
| Injection detection | n=5 | input guard | 1.00 |
| Single measured latency per stage | claim/ledger | claim 21.1 ms | ledger 11.9 ms |

SIE status: **disabled**. All values are synthetic/demo measurements.
Reviewed hand cases: **0/95**. These measurements are sanity checks, not independent efficacy claims.
