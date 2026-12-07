<div align="center">

# 🌾 Bhoomi Bandhu

### An evidence-led agricultural recovery coordination system for Indian farmers

*One crop loss. One insurance claim. One loan. One dealer ledger. **One connected case file.***

**⚡ Semantic matching and reranking powered by [Superlinked SIE](https://superlinked.com)**

![Python](https://img.shields.io/badge/Python-3.12-3776AB?logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)
![SQLite](https://img.shields.io/badge/SQLite-003B57?logo=sqlite&logoColor=white)
![Superlinked SIE](https://img.shields.io/badge/Superlinked-SIE-6C47FF)
![MCP](https://img.shields.io/badge/MCP-server-black)
![Docker](https://img.shields.io/badge/Docker-2496ED?logo=docker&logoColor=white)
![Tests](https://img.shields.io/badge/tests-pytest-0A9EDC)
![License](https://img.shields.io/badge/license-MIT-green)

### 🔗 Live demo: **[ADD YOUR RENDER LINK HERE](https://YOUR-APP-NAME.onrender.com)**
### 📖 API docs: `https://YOUR-APP-NAME.onrender.com/docs`

> ⏳ **Heads-up:** The demo is on Render's free tier, the first request after idle can take 30–60 seconds while the service wakes up. The demo uses **synthetic data only**.

</div>

---

## 📑 Table of contents

1. [TL;DR](#1-tldr)
2. [The problem](#2-the-problem)
3. [A farmer's story](#3-a-farmers-story)
4. [What Bhoomi Bandhu does](#4-what-bhoomi-bandhu-does)
5. [End-to-end workflow](#5-end-to-end-workflow)
6. [The evidence ledger](#6-the-evidence-ledger-the-heart-of-the-project)
7. [Functional modules in detail](#7-functional-modules-in-detail)
8. [System architecture](#8-system-architecture)
9. [Superlinked SIE: the semantic engine](#9-superlinked-sie-the-semantic-engine)
10. [MCP integration](#10-mcp-integration)
11. [User interface](#11-user-interface)
12. [Synthetic data and demo walkthrough](#12-synthetic-data-and-demo-walkthrough)
13. [Evaluation](#13-evaluation)
14. [Quick start](#14-quick-start)
15. [Configuration reference](#15-configuration-reference)
16. [Deploying on Render](#16-deploying-on-render)
17. [Repository structure](#17-repository-structure)
18. [Honest limitations](#18-honest-limitations-what-is-and-isnt-implemented)
19. [Responsible use](#19-responsible-use)
20. [Roadmap](#20-roadmap)
21. [Judging-criteria map](#21-judging-criteria-map)
22. [License and acknowledgements](#22-license-and-acknowledgements)

---

## 1. TL;DR

When a farmer loses a crop, the damage doesn't stop at the field. There is an **insurance claim with a ticking reporting window**, a **bank loan with repayment pressure**, and a **dealer's *udhaar* (credit) ledger** that may not match the farmer's own records. Today these live in separate documents, separate institutions and separate conversations.

**Bhoomi Bandhu pulls them into one shared case file** so a farmer and a supporting caseworker can see:

- 📂 what evidence exists and where it came from,
- ✅ what is verified vs. merely *probable*,
- ⏰ what is urgent, and what depends on what,
- 🧾 what was decided, by whom, and why.

It is deliberately **decision-support, not decision-making**. Every conclusion carries its source, confidence, extraction method and status, and every approval or refusal is audited.

| | |
|---|---|
| **Stack** | Python · FastAPI · SQLite · scikit-learn · Superlinked SIE · MCP · Docker |
| **Semantic engine** | **Superlinked SIE**: `BAAI/bge-m3` embeddings + `BAAI/bge-reranker-v2-m3` reranking, with a resilience fallback if the endpoint is unreachable |
| **Interface** | Browser UI (HTML/CSS/JS) + REST API + MCP server |
| **Data** | 100% synthetic, no real farmer records |
| **Reproducible** | `pytest` + `python -m eval.run_eval` |

### ⚡ Built on Superlinked SIE

Superlinked SIE is the **semantic engine** of Bhoomi Bandhu. Every messy-record question in the product, *"is this khata entry the same person as that bank row?"*, goes through it.

| Where SIE is used | What it does | Why it matters for farmers |
|---|---|---|
| **Document embeddings** (`bge-m3`, batched) | Embeds khata lines, bank rows and names into one semantic space | Matches records across spelling, transliteration and format differences |
| **Query-mode embeddings** | Embeds the name/entity being looked up in query mode | Better recall than reusing document embeddings |
| **Reranking** (`bge-reranker-v2-m3`) | Reorders candidate matches by relevance | The caseworker sees the most likely match first |
| **Entity extraction** (`SIE_NER_MODEL`, configurable) | Pulls entities from free-text records | Turns unstructured notes into matchable fields |
| **Evidence ledger integration** | Every SIE-backed match is stored with its confidence, method and status | The caseworker can tell SIE-backed results from rule-based ones |

**Why SIE instead of a hand-rolled stack?**

- 🧠 **No model-serving burden:** embedding and reranking models are consumed as a service instead of being hosted and scaled ourselves.
- 🌐 **Multilingual by design:** `bge-m3` is a multilingual model, which suits records mixing English with Hindi/Punjabi transliterations.
- 🔁 **Models are configuration, not code:** swapping a model is a settings change.
- 🔒 **Hosted or local:** use a serverless key for the demo, or a local endpoint when evidence is sensitive.

See [§9](#9-superlinked-sie-the-semantic-engine) for the full integration and [§13](#13-evaluation) for the SIE evaluation.

---

## 2. The problem

A farmer facing crop loss may have evidence scattered across:

- Insurance policy documents and insurer notices
- Crop-loss descriptions (written or spoken)
- Loan statements and bank transaction CSVs
- Dealer invoices and handwritten *khata* entries
- Photographs and field observations
- Weather and vegetation-index (NDVI) records

This information is often **incomplete, duplicated, inconsistent, or hard to connect**. Handling each piece in isolation causes real harm:

| # | Failure mode | Consequence |
|---|---|---|
| 1 | Deadlines are overlooked | Claim can be rejected for late reporting |
| 2 | Documents aren't linked to the right case | Evidence is lost or misattributed |
| 3 | Names/amounts differ across records (*Ramesh Kumar* vs *Ramesh Kumaar*) | Ledger disputes, duplicate or missed entries |
| 4 | Loan pressure isn't considered alongside the claim | Poor sequencing of actions |
| 5 | Caseworker can't tell which evidence supports which conclusion | Slow, untrustworthy reviews |
| 6 | No audit trail for decisions | No accountability |

> **The core problem:** fragmented agricultural recovery information and the lack of a coordinated, evidence-traceable workflow.

---

## 3. A farmer's story

> *Meet Ramesh (synthetic persona). A hailstorm damages part of his wheat crop.*
>
> - His **crop insurance** requires him to report loss within a fixed window. He isn't sure how many days he has left.
> - He has a **bank loan** and has started receiving repayment reminders with threatening language.
> - His **fertiliser dealer's khata** shows an outstanding balance, but the dealer's spelling of his name differs from the bank's, and one amount doesn't match his own notes.
> - He has a few photos, a bank CSV, and a voice description of what happened.

**Without Bhoomi Bandhu:** four documents, three institutions, no shared picture.

**With Bhoomi Bandhu:** a caseworker opens *one* case, sees the reporting-window status, the flagged loan-pressure language, the reconciled dealer balance with a match confidence, and a dependency-ordered action list, with every item traceable to its evidence.

---

## 4. What Bhoomi Bandhu does

| Capability | What it gives the caseworker |
|---|---|
| **Connected recovery case** | Crop loss, insurance, loan and dealer credit in one shared case state |
| **Evidence ledger** | Each result tagged with source · confidence · extraction method · status · verdict |
| **Reporting-window checks** | Deterministic rule evaluation with an explanation of *why* it passed/failed |
| **Threat-language detection** | TF-IDF classifier flags pressure/threat language in loan communications |
| **Dealer-ledger reconciliation** | Fuzzy + optional semantic name matching, amount comparison, discrepancy report |
| **Dependency-aware action plan** | Urgent tasks first; tasks that need evidence or verification are marked as such |
| **Audited approvals/refusals** | Every human decision is recorded |
| **Semantic matching with Superlinked SIE** | `bge-m3` embeddings + `bge-reranker-v2-m3` reranking surface likely matches across messy records |
| **MCP server** | Lets MCP-compatible AI clients call selected Bhoomi Bandhu capabilities as tools |
| **Offline evaluation** | Reproducible synthetic benchmark with the retrieval path reported explicitly |

---

## 5. End-to-end workflow

### 5.1 Five-stage workflow

```mermaid
flowchart LR
    A["1. Collect evidence<br/>typed or spoken report, policy and notice,<br/>khata table, bank CSV, photos, NDVI CSV"]
    B["2. Create a shared case<br/>crop loss + insurance +<br/>loan + dealer credit"]
    C["3. Analyse evidence<br/>extraction, classification, matching,<br/>retrieval, deadline checks, reconciliation"]
    D["4. Coordinate actions<br/>dependency-aware plan,<br/>urgent vs needs-verification"]
    E["5. Record decisions<br/>ledger verdicts + audited<br/>approvals and refusals"]
    A --> B --> C --> D --> E
```

### 5.2 Detailed case flow

```mermaid
flowchart TD
    F["Farmer / Caseworker"] --> IN["Inputs"]
    IN --> I1["Crop-loss report<br/>typed or browser speech"]
    IN --> I2["Policy and insurer notice"]
    IN --> I3["Bank CSV and loan messages"]
    IN --> I4["Dealer khata table"]
    IN --> I5["Weather / NDVI CSV"]

    I1 --> CASE[("Shared case in SQLite")]
    I2 --> CASE
    I3 --> CASE
    I4 --> CASE
    I5 --> CASE

    CASE --> CLAIM["Claim module<br/>reporting-window rules, VERIFY-tagged"]
    CASE --> LOAN["Loan module<br/>TF-IDF threat-language classifier"]
    CASE --> LEDGER["Ledger module<br/>fuzzy match + optional SIE semantic match"]

    CLAIM --> EV["Evidence ledger<br/>source, confidence, method, status, verdict"]
    LOAN --> EV
    LEDGER --> EV

    EV --> PLAN["Recovery coordination<br/>dependency-aware action plan"]
    PLAN --> HUMAN{"Caseworker review"}
    HUMAN -->|Approve| AUDIT[("Audit log")]
    HUMAN -->|Refuse| AUDIT
    HUMAN -->|Needs more evidence| CASE
```

### 5.3 What happens when a name needs matching

```mermaid
sequenceDiagram
    autonumber
    participant CW as Caseworker
    participant API as FastAPI
    participant LG as Ledger module
    participant SIE as Superlinked SIE
    participant DB as SQLite
    CW->>API: Submit khata + bank records
    API->>LG: Reconcile entries
    LG->>LG: Fuzzy match on names and amounts
    alt SIE configured and available
        LG->>SIE: Embed candidates (bge-m3) and rerank (bge-reranker-v2-m3)
        SIE-->>LG: Scored candidates
        LG->>LG: Record retrieval path = SIE
    else SIE disabled or unavailable
        LG->>LG: Use deterministic fallback
        LG->>LG: Record retrieval path = fallback
    end
    LG->>DB: Store match, confidence, method, status
    API-->>CW: Matches, discrepancies, verdicts with evidence
    CW->>API: Approve or refuse
    API->>DB: Write audit record
```

---

## 6. The evidence ledger (the heart of the project)

Bhoomi Bandhu is built on one principle: **an answer is only as useful as your ability to check it.** Instead of returning free-floating AI output, every result is attached to an evidence record:

| Field | Purpose | Example |
|---|---|---|
| **Source** | Where the information came from | `khata_row_14`, `bank.csv:line 22` |
| **Confidence** | How reliable the extraction/match is | `0.93` |
| **Extraction method** | How it was obtained | `fuzzy`, `sie-rerank`, `rule`, `tfidf` |
| **Status** | Where it stands | `available` · `uncertain` · `verified` · `needs review` |
| **Verdict** | What the system concluded | `probable match`, `window open`, `discrepancy` |

**Why this matters**

- A caseworker sees not just *what* the system recommends but *why*.
- A **probable match** is never presented as a **verified fact**.
- Fallback results are never labelled as SIE results.
- Approvals and refusals are written to an **audit log**.

> ⚠️ An evidence-ledger entry is **not** proof that a source document has been independently authenticated. It records provenance and the system's reasoning, not legal verification.

---

## 7. Functional modules in detail

### A. 🌱 Crop-loss and insurance-claim management

**Purpose:** organise crop-loss evidence and support the claim workflow.

- Receives the farmer's crop-loss description (typed, or via browser speech recognition)
- Works with synthetic policy and notice information
- Runs **deterministic reporting-window and claim-deadline checks**
- Surfaces missing or uncertain information
- Explains *why* a check produced its result

All rules in `data/rules.json` are tagged **`VERIFY`**: they are illustrative and must **not** be treated as authoritative insurance or legal rules.

### B. 🏦 Loan-pressure handling

**Purpose:** connect the farmer's financial situation to the recovery process.

- Reviews synthetic loan and bank information
- Flags language indicating financial pressure or threats using a **TF-IDF + scikit-learn classifier**
- Helps the caseworker prioritise follow-up actions

The classifier is a **supporting text-classification component**, not a credit-risk model and not financial or legal advice.

### C. 📒 Dealer-credit (*udhaar*) reconciliation

**Purpose:** reconcile dealer khata records against other records.

- Processes synthetic dealer and khata data
- Matches names with spelling variations (fuzzy matching, plus optional semantic matching via SIE)
- Compares amounts and flags discrepancies
- Produces reconciliation results, each tagged **probable** vs **verified**

### D. 🧭 Recovery coordination

**Purpose:** turn separate findings into one ordered plan.

- Maintains shared case state
- Models **dependencies** between actions (e.g. *"submit claim"* may depend on *"confirm reporting window"* and *"attach loss evidence"*)
- Separates **urgent** actions from those **awaiting evidence/verification**
- Records approvals and refusals in the audit log

---

## 8. System architecture

```mermaid
flowchart TB
    U["Farmer / Caseworker<br/>browser, typed input, browser speech, file inputs"]
    FE["Frontend<br/>static/index.html · app.js · i18n.js · style.css"]
    API["FastAPI application<br/>app/main.py"]

    subgraph CORE["Core modules"]
        CL["Claim module<br/>reporting-window checks"]
        LN["Loan module<br/>TF-IDF threat classifier"]
        LD["Ledger module<br/>fuzzy + semantic reconciliation"]
        RC["Recovery coordination<br/>case state, dependencies, audit"]
    end

    DB[("SQLite<br/>case records and audit log")]
    SIE["Superlinked SIE: semantic engine<br/>bge-m3 embeddings · bge-reranker-v2-m3"]
    MCP["MCP server<br/>mcp_server.py"]
    EV["Evaluation<br/>eval/run_eval.py + synthetic cases"]
    AI["MCP-compatible AI clients"]

    U --> FE --> API
    API --> CL
    API --> LN
    API --> LD
    API --> RC
    CL --> DB
    LN --> DB
    LD --> DB
    RC --> DB
    LD ==> SIE
    MCP --> API
    AI --> MCP
    EV -.offline.-> CORE
```

### Technology stack

| Layer | Technology | Role |
|---|---|---|
| Language | Python 3.12 | Application code |
| Backend | FastAPI | HTTP API + static frontend serving |
| Frontend | HTML, CSS, vanilla JS | Farmer-friendly UI with i18n |
| Storage | SQLite | Case state and audit records |
| ML | scikit-learn (TF-IDF) | Threat-language classification |
| Matching | Fuzzy string matching | Approximate name matching |
| Semantic engine | **Superlinked SIE** | Embeddings, reranking and entity extraction |
| Integration | MCP | Tool access for AI clients |
| Packaging | Docker / Docker Compose | Reproducible runtime |
| Testing | pytest | Automated tests |

**Design decision:** one FastAPI-served full-stack app (no separate frontend host), which keeps deployment to a single container.

---

## 9. Superlinked SIE: the semantic engine

[Superlinked's SIE](https://superlinked.com) (Serverless Infrastructure for Embeddings) is the **semantic engine** behind Bhoomi Bandhu's record matching and retrieval.

```mermaid
flowchart LR
    R["Ledger records<br/>khata lines, bank rows, names"] --> E["SIE: batched document embeddings<br/>bge-m3"]
    Q["Name or entity to match"] --> QE["SIE: query-mode embedding<br/>bge-m3"]
    E --> C["Candidate retrieval"]
    QE --> C
    C --> RR["SIE: rerank<br/>bge-reranker-v2-m3"]
    RR --> L["Evidence ledger<br/>confidence, method, status"]
    L --> H{"Caseworker review"}
```

| Use | Model / setting |
|---|---|
| Document and query embeddings | `BAAI/bge-m3` |
| Candidate reranking | `BAAI/bge-reranker-v2-m3` |
| Batched embedding of document lines | Batched calls |
| Query-mode embeddings | Query-specific mode |
| Optional entity extraction | `SIE_NER_MODEL` |

### Why semantic matching for this problem?

Indian agricultural records mix **spelling variants, transliterations (Hindi/Punjabi ↔ English) and abbreviations**. Pure string distance handles *Kumar/Kumaar*; it struggles with *Ramesh S/o Hari* vs *R. Kumar (Hari's son)*. Embeddings plus a reranker give the system a way to surface those harder candidates, **while the caseworker still decides**.

### Behaviour by configuration

| Configuration | Behaviour |
|---|---|
| No `SIE_API_KEY`, no `SIE_URL` | Resilience mode: deterministic fallback, no semantic layer |
| `SIE_API_KEY` set | Serverless SIE configuration |
| Explicit `SIE_URL` set | Uses the configured SIE endpoint (e.g. local) |
| SIE unreachable | Degrades gracefully to the fallback and says so in the status panel |

The **system-status panel** in the UI shows whether SIE is **disabled / configured / available / degraded**.

### Honesty guarantees

- ✅ **Resilient by design:** if the SIE endpoint is unreachable, a case review keeps working in fallback mode instead of failing.
- ✅ Fallback results are **never reported as SIE results**.
- ✅ The evaluation reports **which retrieval path** was used.
- 🔒 For sensitive evidence, prefer a **local SIE** deployment unless there is appropriate consent to send data to a remote service.

> **Note:** the SIE-based guard is currently a **stub** (see [limitations](#18-honest-limitations-what-is-and-isnt-implemented)).

---

## 10. MCP integration

`mcp_server.py` exposes selected Bhoomi Bandhu capabilities through the **Model Context Protocol**, so MCP-compatible AI clients can call them as tools.

- It is an **integration layer**, not a separate farmer-facing app.
- **Current limitation:** the web UI supports approvals, but **no MCP approve tool is exposed yet**, so approvals stay human-in-the-loop through the UI.

<!-- TODO: add the exact tool names/descriptions from mcp_server.py here -->

| Tool | What it does |
|---|---|
| `TODO_tool_name` | `TODO: short description` |

**Run the MCP server**

```bash
python mcp_server.py
```

**Example client configuration** (adapt the path to your machine):

```json
{
  "mcpServers": {
    "bhoomi-bandhu": {
      "command": "python",
      "args": ["/absolute/path/to/Bhoomi-bandhu/mcp_server.py"]
    }
  }
}
```

---

## 11. User interface

A farmer-friendly interface with a green, earthy, Krishi-inspired look, designed to make a complex workflow readable rather than looking like a generic finance dashboard.

| File | Responsibility |
|---|---|
| `static/index.html` | Page structure |
| `static/app.js` | Interactions and application logic |
| `static/i18n.js` | Language/text support |
| `static/style.css` | Styling and layout |
| `static/krishi-folk-banner.png` | Agricultural banner |

**Voice input:** the UI uses **browser speech recognition**. This is client-side only. Server-side audio transcription is **not** implemented.

### 📸 Screenshots

<!-- Add screenshots to docs/screenshots/ and uncomment -->
<!--
| Case overview | Evidence ledger |
|---|---|
| ![Case overview](docs/screenshots/case-overview.png) | ![Evidence ledger](docs/screenshots/evidence-ledger.png) |

| Ledger reconciliation | System status |
|---|---|
| ![Reconciliation](docs/screenshots/reconciliation.png) | ![Status](docs/screenshots/system-status.png) |
-->

---

## 12. Synthetic data and demo walkthrough

All data is **synthetic**, generated by `data/generate_data.py`:

- Synthetic farmer and case profiles
- Crop-loss and insurance examples
- Loan and bank records
- Dealer-credit / khata examples
- Weather and synthetic NDVI consistency signals
- Evaluation cases

**Demo walkthrough (`app/demo.py`):** a fixed, reproducible walkthrough with deterministic mock receipts.

> The demo walkthrough uses fixtures. It **does not call SIE** and **does not mutate** live case, queue, or audit state. It illustrates the workflow; it is not proof of a live insurance or banking process.

**Suggested path for a first-time reviewer**

1. Open the app and check the **system-status panel** (is SIE disabled, configured, or available?).
2. Run the **demo walkthrough** to see the end-to-end flow.
3. Open a case and inspect the **evidence ledger** for a dealer-ledger match: look at its source, confidence, method and status.
4. Look at the **dependency-aware action plan** and which actions are blocked on evidence.
5. **Approve or refuse** an action and confirm it appears in the audit record.
6. Open `/docs` to explore the REST API.

---

## 13. Evaluation

Reproduce everything with:

```bash
python -m eval.run_eval
```

### Reported results (synthetic)

| Metric | Sample size | Result |
|---|---:|---:|
| Name-matching accuracy | 25 | 0.96 |
| Retrieval hit@1 | 3 | 1.00 |
| Threat-language accuracy (TF-IDF) | 40 | 1.00 |
| Threat-language baseline | 40 | 0.70 |
| Unclear-classification rate | 40 | 0.00 |
| Reporting-window rule accuracy | 10 | 1.00 |
| Ledger-reconciliation accuracy | 100 | 1.00 |
| Guard: unsafe blocked | 3 | 1.00 |
| Guard: safe falsely blocked | 3 | 0.00 |
| Injection detection | 5 | 1.00 |
| Claim-stage latency | 1 run | 21.1 ms (baseline) |
| Ledger-stage latency | 1 run | 11.9 ms (current) |

### SIE vs fallback (retrieval path comparison)

<!-- TODO: run `python -m eval.run_eval` with SIE configured and fill this in with real numbers. Do not publish placeholders. -->

| Matching approach | Test set | Hit@1 | Notes |
|---|---|---:|---|
| Fuzzy / lexical only | `TODO` | `TODO` | Fallback path |
| **Superlinked SIE** (`bge-m3` + `bge-reranker-v2-m3`) | `TODO` | `TODO` | SIE path |

### ⚠️ How to read these numbers

We want to be upfront rather than impressive:

- These are **synthetic sanity checks**, **not** externally validated, real-world performance.
- **Sample sizes are small** (some are 3–10 cases).
- `data/hand_cases.jsonl` is marked **`reviewed: false`**: hand-drafted, not independently reviewed.
- Because the synthetic data is generated by us, scores near 1.00 mostly show the pipeline works as designed, **not** that it will generalise.
- **OCR gate precision** is not separately measured.
- **Latency** figures are single measurements, not statistically representative.
- The evaluation reports the **retrieval path** (SIE vs fallback), so results are never silently attributed to SIE.

---

## 14. Quick start

### Prerequisites

- Python **3.12**
- (Optional) Docker + Docker Compose
- A Superlinked SIE key or endpoint (**recommended**: this is how the project is meant to run)

### Option A: Local (Windows PowerShell)

```powershell
git clone https://github.com/KomalDeep355/Bhoomi-bandhu.git
cd Bhoomi-bandhu

python -m venv .venv
.venv\Scripts\Activate.ps1

python -m pip install -r requirements.txt

python data/generate_data.py      # create synthetic data
python -m app.classifier          # train/prepare the TF-IDF classifier

python -m pytest                  # run tests

uvicorn app.main:app --reload
```

Open **http://localhost:8000** (API docs at **/docs**).

### Option A: Local (macOS / Linux)

```bash
git clone https://github.com/KomalDeep355/Bhoomi-bandhu.git
cd Bhoomi-bandhu

python3 -m venv .venv
source .venv/bin/activate

python -m pip install -r requirements.txt

python data/generate_data.py
python -m app.classifier

python -m pytest

uvicorn app.main:app --reload
```

### Option B: Docker

```bash
docker compose up --build
```

Open **http://localhost:8002** (host port 8002 → container port 8000).

The Dockerfile uses Python 3.12-slim, installs dependencies, generates synthetic data, prepares the classifier and starts FastAPI. The **local SIE** runs under a separate Docker Compose profile.

### Enabling Superlinked SIE (recommended)

Set one of these **before starting the app** to run the full semantic pipeline:

```bash
# Hosted / serverless
export SIE_API_KEY="your-key"

# or an explicit endpoint (e.g. local SIE)
export SIE_URL="http://localhost:XXXX"

# optional entity extraction
export SIE_NER_MODEL="your-ner-model"
```

Restart the app and check the **system-status panel**. Without these variables, the app uses deterministic fallback matching.

### Run the evaluation

```bash
python -m eval.run_eval
```

---

## 15. Configuration reference

| Variable | Required | Description |
|---|:---:|---|
| `SIE_API_KEY` | ⭐ Recommended | Enables serverless Superlinked SIE |
| `SIE_URL` | ⭐ Recommended (alternative to the key) | Explicit SIE endpoint (e.g. a local deployment) |
| `SIE_NER_MODEL` | No | Model for optional SIE-based entity extraction |

<!-- TODO: add any other env vars the app reads (e.g. database path, port) -->

---

## 16. Deploying on Render

The project is a **single FastAPI app** serving both backend and frontend, so it deploys as one Docker web service.

1. Push the repo to GitHub (public).
2. In Render: **New → Web Service → Connect repository**.
3. **Environment:** Docker (uses the root `Dockerfile`).
4. Ensure the app listens on **`0.0.0.0:8000`** (set the service port to `8000` if prompted).
5. **Add `SIE_API_KEY`** (or `SIE_URL`, plus `SIE_NER_MODEL` if you use entity extraction) as environment variables so the deployed demo runs the Superlinked semantic layer.
6. Deploy, then verify the home page, `/docs`, and the system-status panel.
7. Paste your service URL at the **top of this README**.

### Deployment caveats

| Caveat | Detail |
|---|---|
| SIE service in Compose | The local-SIE service in `docker-compose.yml` is **not** launched when deploying only the Dockerfile. Use `SIE_API_KEY` / `SIE_URL` instead. |
| SQLite persistence | SQLite inside an ephemeral container filesystem **may be lost on redeploy or restart**. Use a Render persistent disk or an external database for durable records. |
| Free-tier cold starts | The service may sleep when idle; the first request can be slow. |
| Data | The public demo should use **synthetic records only**. |

---

## 17. Repository structure

```text
Bhoomi-bandhu/
├── app/
│   ├── agents/              # agent/module logic
│   ├── classifier.py        # TF-IDF threat-language classifier
│   ├── db.py                # SQLite access
│   ├── demo.py              # deterministic demo walkthrough
│   ├── engine.py            # core claim / loan / ledger logic
│   ├── main.py              # FastAPI app and routes
│   ├── ocr.py               # OCR gate (image OCR not wired into upload flow)
│   └── replies.py           # response templates
├── data/
│   ├── generate_data.py     # synthetic data generator
│   ├── rules.json           # reporting-window rules (all marked VERIFY)
│   └── hand_cases.jsonl     # hand-drafted eval cases (reviewed: false)
├── eval/
│   └── run_eval.py          # offline evaluation runner
├── scripts/                 # utility and validation scripts
├── static/
│   ├── index.html
│   ├── app.js
│   ├── i18n.js
│   ├── style.css
│   └── krishi-folk-banner.png
├── tests/
│   ├── conftest.py
│   └── test_engine.py
├── mcp_server.py            # MCP integration
├── Dockerfile
├── docker-compose.yml
├── requirements.txt
├── .dockerignore
├── .gitignore
├── README.md
└── LICENSE
```

---

## 18. Honest limitations: what is and isn't implemented

We would rather you trust this README than be impressed by it.

| Capability | Status |
|---|---|
| FastAPI application | ✅ Implemented |
| Browser interface | ✅ Implemented |
| SQLite case state | ✅ Implemented |
| Crop / loan / ledger checks | ✅ Implemented as demo logic |
| Fuzzy matching | ✅ Implemented |
| TF-IDF threat classifier | ✅ Implemented |
| Superlinked SIE embeddings + reranking | ✅ Integrated (needs an SIE key or endpoint) |
| MCP server | ✅ Implemented (no approve tool exposed) |
| Automated tests + synthetic evaluation | ✅ Present |
| Deterministic demo receipts | ✅ Present |
| Browser speech recognition | ✅ Present in UI |
| Server-side speech transcription | ❌ Not implemented |
| Image OCR in the upload flow | ❌ Not implemented |
| Image understanding as evidence | ❌ Not implemented |
| SIE guard | 🟠 Stub |
| Server-side audio calls | 🟠 Stub |
| Authoritative insurance / legal rules | ❌ Not implemented (all rules are `VERIFY`) |
| Live bank / insurer / government-portal integration | ❌ Not implemented |
| MCP approval tool | ❌ Not exposed |
| Independently validated benchmark | ❌ Not yet available |

**Other caveats**

- Weather and NDVI comparisons are **consistency signals, not proof of crop loss**.
- **Punjabi and Hindi** templates need **native-speaker review**.
- Uploaded **photographs are not analysed as evidence** in this version.
- The demo walkthrough does not exercise live case mutation or SIE.

---

## 19. Responsible use

- **Decision support, not decision-making.** It does not replace insurers, banks, government authorities, or legal professionals.
- **Human in the loop.** Approvals and refusals are human actions and are audited.
- **Probable ≠ verified.** Matches carry confidence and status.
- **Synthetic data only** in this repository and demo. Do not upload real personal or financial records to a public deployment.
- **Privacy.** For real-world use, prefer a local SIE deployment and ensure consent before sending any data to a remote service.
- **Rules are illustrative.** Do not rely on `rules.json` for real claims.

---

## 20. Roadmap

*Planned, not implemented.*

- [ ] Real OCR for uploaded documents and photographs
- [ ] Server-side audio transcription
- [ ] Native-speaker-validated Hindi, Punjabi and other regional-language support
- [ ] Persistent database for deployed cases
- [ ] Independently reviewed evaluation datasets
- [ ] Head-to-head testing of SIE retrieval vs fuzzy/lexical baselines
- [ ] Stronger provenance and human-verification workflows
- [ ] Crop-loss consistency checks on real, appropriately licensed datasets
- [ ] More MCP tools, including permission-aware approvals

---

## 21. Judging-criteria map

| Typical criterion | Where Bhoomi Bandhu addresses it |
|---|---|
| **Real-world problem** | Fragmented crop-loss, claim, loan and dealer-credit information for farmers (§2–3) |
| **Use of Superlinked SIE** | Central to the design: batched `bge-m3` document embeddings, query-mode embeddings, `bge-reranker-v2-m3` reranking and configurable entity extraction, all feeding the evidence ledger (§1, §9) |
| **Breadth, not a single API call** | Embed + query-embed + rerank + NER used together in one matching pipeline (§9) |
| **Sponsor-tech evidence** | SIE-path vs fallback comparison reported in the evaluation (§13) |
| **Technical depth** | Multi-module FastAPI app, SQLite state, TF-IDF classifier, fuzzy + semantic matching, MCP server (§7–8, 10) |
| **Trust and transparency** | Evidence ledger, audit log, VERIFY-tagged rules, honest limitations (§6, 18–19) |
| **Reproducibility** | Tests, eval runner, Docker, synthetic data generator (§13–14) |
| **Usability** | Farmer-friendly UI, i18n, browser voice input (§11) |
| **Deployability** | Single Docker service, Render guide (§16) |

---

## 22. License and acknowledgements

Released under the **MIT License**. See [`LICENSE`](LICENSE).

**Acknowledgements**

- [Superlinked](https://superlinked.com) for SIE and the infothon
- [BAAI](https://huggingface.co/BAAI) for `bge-m3` and `bge-reranker-v2-m3`
- FastAPI, scikit-learn, SQLite, and the Model Context Protocol community
- Third-party models and libraries remain under their own licenses.

<!-- TODO: add author name / contact / team here -->

---

<div align="center">

**Built to help a farmer see the whole picture, and to show their work.** 🌾

</div>
