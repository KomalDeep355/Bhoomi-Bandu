**Workflow:** A small farmer after a crop loss, helped by a caseworker, handles an insurance claim, loan pressure and dealer credit records.
**Input:** Typed or spoken reports, policy and notice documents, khata tables, bank CSVs, photos and synthetic NDVI CSV values.
**Action:** Shared case files check claim deadlines and evidence, loan conduct, ledger reconciliation and dependency-aware action plans.
**Proof:** Evidence-ledger verdicts show source, confidence, extraction method and status; approvals and refusals are audited.

# Bhoomi Bandhu
An agent that turns a farmer's crop-loss evidence into one coordinated, synthetic recovery case: claim, loan-pressure handling and udhaar ledger reconciliation.

## What already exists
The project currently provides a FastAPI app, SQLite state, crop/loan/ledger checks, fuzzy and optional SIE matching, a TF-IDF classifier, MCP tools, a browser UI and deterministic mock receipts.

> This is a synthetic, caseworker-oriented demonstration for the Indian agricultural recovery workflow. It is not a substitute for an insurer, bank, government portal or legal adviser.

## Architecture
```mermaid
flowchart LR
  UI[Browser UI] --> API[FastAPI /api]
  API --> CASE[Shared case and evidence ledger]
  API --> ENGINE[Engine checks]
  ENGINE --> CLAIM[Claim]
  ENGINE --> LOAN[Loan shield]
  ENGINE --> LEDGER[Ledger reconciliation]
  ENGINE --> GUARD[Input / output / action guards]
  CASE --> DB[(SQLite)]
  ENGINE --> SIE[SIE optional]
  API --> MCP[MCP stdio server]
  MCP --> ENGINE
  ENGINE --> PORTAL[Mock portal receipts]
```

## Windows run
```powershell
python -m venv .venv
.venv\Scripts\activate
python -m pip install -r requirements.txt
python data/generate_data.py
python -m app.classifier
python -m pytest
uvicorn app.main:app --reload
```
Open http://localhost:8000.

## SIE setup
- `SIE_API_KEY`: API key for a Serverless SIE deployment.
- Leave `SIE_URL` unset for Serverless; the SDK uses its documented Serverless endpoint when a key is present.
- `SIE_URL` (or `SIE_BASE_URL`): explicit SIE endpoint. For local SIE, use `http://localhost:8003` from the host or `http://sie:8000` from the app container.
- With no SIE key or URL, the app uses deterministic fallback matching. The System status panel distinguishes disabled, configured, available and degraded SIE states.
- `SIE_NER_MODEL` optionally enables entity extraction. Image OCR and server-side audio transcription are not wired into the upload flow.
- The app uses `BAAI/bge-m3` for document/query embeddings and `BAAI/bge-reranker-v2-m3` for candidate reranking. Document lines are embedded in batches; query embeddings use query mode.
- When SIE is enabled, text submitted for matching, retrieval or extraction may be sent to the configured SIE endpoint. Use a local endpoint for sensitive evidence or obtain the appropriate consent before using Serverless.

To use the optional local SIE service with Docker Compose:
```powershell
$env:SIE_URL = "http://sie:8000"
docker compose --profile local-sie up --build
```
The web app is at http://localhost:8002. Without `SIE_URL` or `SIE_API_KEY`, it remains in fallback mode.

## Evaluation
Run `python -m eval.run_eval` to regenerate the synthetic evaluation report. The table below is the latest offline run; it is a sanity check, not an external benchmark.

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

These are synthetic sanity checks, not independent efficacy claims. `data/hand_cases.jsonl` is explicitly marked `reviewed: false`; results should not be presented as a validated benchmark until the cases have been independently reviewed. The evaluation reports the actual retrieval path used rather than labelling fallback results as SIE results.

## Docker
```powershell
docker compose up --build
```
The container listens on port 8000 and is published as http://localhost:8002. `.dockerignore` excludes local databases, virtual environments and environment files from the build context.
The local-SIE profile is optional:
```powershell
$env:SIE_URL = "http://sie:8000"
docker compose --profile local-sie up --build
```

## Honest limitations
- Every rule in `data/rules.json` is marked **VERIFY**. None is treated as an authoritative legal determination.
- The SIE guard and server audio calls are stubs; they are not active capabilities.
- Image OCR is not wired into uploads; images are not readable evidence in this build. NER and retrieval use deterministic fallback behavior when SIE is unavailable.
- The Run demo walkthrough uses fixed synthetic fixtures; it does not call SIE or mutate the live case, queue or audit state.
- All demo and training records are synthetic. Weather events and NDVI comparisons are consistency signals, not proof.
- Punjabi and Hindi templates require native-speaker review.
- `data/hand_cases.jsonl` is a Copilot-drafted starting set with `reviewed: false`; it must be reviewed and edited.
- Browser speech recognition is kept in the UI; server-side audio transcription is not implemented.
- Approval exists only in the web UI; no MCP approve tool is exposed.

## Licence
MIT licensed. See `LICENSE`.

Superlinked has permission to republish this project as an example.
