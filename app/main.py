import io, os, csv
from contextlib import asynccontextmanager
from fastapi import FastAPI, UploadFile, File, HTTPException, Request
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from . import engine as E, agents


@asynccontextmanager
async def lifespan(app):
    yield
    E.close_sie()


app = FastAPI(title="Bhoomi Bandhu", lifespan=lifespan)
class Q(BaseModel):
    text: str = ""; a: str = ""; b: str = ""; c: str = ""

class CaseInput(BaseModel):
    text: str = ""
    kind: str = "text"
    name: str = "pasted-input"

class Approval(BaseModel):
    role: str = "farmer"
    by: str = "human"
    reason: str = ""

def extract_text(filename, content_type, raw):
    if filename.lower().endswith(".pdf"):
        from pypdf import PdfReader
        return "\n".join((page.extract_text() or "") for page in PdfReader(io.BytesIO(raw)).pages)
    if content_type and not content_type.startswith("image"):
        return raw.decode("utf-8", "replace")
    return ""

@app.post("/api/preview")
async def preview(files: list[UploadFile] = File(...)):
    previews = []
    for file in files:
        filename = file.filename or "unnamed file"
        raw = await file.read()
        try:
            text = extract_text(filename, file.content_type or "", raw)
        except Exception as exc:
            previews.append({
                "name": filename,
                "status": "error",
                "message": "Could not extract text from this PDF. Check that the file is valid.",
                "detail": str(exc),
            })
            continue
        previews.append({
            "name": filename,
            "status": "ready" if text.strip() else "no_text",
            "text": text[:6000],
            "line_count": len([line for line in text.splitlines() if line.strip()]),
            "truncated": len(text) > 6000,
            "message": (
                "Text preview is ready. This file has not been saved."
                if text.strip()
                else "No text could be extracted. Image OCR is not enabled; upload will save a note, not readable contents."
            ),
        })
    return {"previews": previews}

@app.post("/api/upload")
async def upload(files: list[UploadFile] = File(...)):
    for file in files:
        filename = file.filename or "unnamed file"
        raw = await file.read()
        try:
            text = extract_text(filename, file.content_type or "", raw)
        except Exception as exc:
            raise HTTPException(
                status_code=422,
                detail=f"Could not extract text from {filename}. Check that the file is valid.",
            ) from exc
        guard = E.input_guard(text)
        if guard["flagged"]:
            E.log("refusal", reason="input guard warning", evidence=guard, source=filename)
        E.add_doc(filename, text or "[no text: images need OCR, not wired in this build]")
    return {"docs": [d["name"] for d in E.STATE["docs"]]}
@app.post("/api/claim")
def claim(q: Q): return E.claim(q.text, q.a, q.b, q.c)
@app.post("/api/loan")
def loan(q: Q): return E.loan(q.text, q.a)
@app.post("/api/ledger")
def ledger(q: Q): return E.ledger(q.text, q.a)
@app.post("/api/messy")
def messy(q: Q): return E.messy(q.text)
@app.post("/api/ask")
def ask(q: Q): return {"evidence": E.search(q.text)}
@app.post("/api/chat")
def chat(q: Q): return E.chat(q.text)
@app.post("/api/case")
def case(c: dict): return agents.run_case(c)
@app.get("/api/plan")
def plan(): return E.plan()
@app.get("/api/state")
def state(): return {"docs": [d["name"] for d in E.STATE["docs"]], "queue": E.STATE["queue"], "audit": E.STATE["audit"], "case": E.STATE["case"], "sie": bool(E.SIE), "sie_status": E.sie_status()}

@app.post("/api/case/new")
def case_new():
    from . import db
    case_id = db.create_case()
    E.STATE["case"]["case_id"] = case_id
    E.log("case_created", case_id=case_id)
    return {"case_id": case_id}

@app.post("/api/case/{case_id}/input")
async def case_input(case_id: str, request: Request):
    from . import db
    if db.get_case(case_id) is None:
        raise HTTPException(status_code=404, detail="case not found")
    items = []
    content_type = request.headers.get("content-type", "")
    if content_type.startswith("application/json"):
        payload = await request.json()
        text = str(payload.get("text", ""))
        kind = str(payload.get("kind", "text"))
        name = str(payload.get("name", "pasted-input"))
        guard = E.input_guard(text)
        items.append(db.add_case_input(case_id, kind, name, text, "pasted/text"))
        if guard["flagged"]:
            E.log("refusal", reason="input guard warning", evidence=guard, case_id=case_id)
    elif content_type.startswith("multipart/form-data"):
        form = await request.form()
        for name, upload in form.multi_items():
            if not hasattr(upload, "read"):
                continue
            raw = await upload.read()
            text = extract_text(upload.filename or "unnamed", upload.content_type or "", raw)
            guard = E.input_guard(text)
            items.append(db.add_case_input(case_id, "file", upload.filename or "unnamed", text, "uploaded file"))
            if upload.content_type and upload.content_type.startswith("image"):
                duplicate = E.check_duplicate(case_id, upload.filename or "unnamed", raw)
                if duplicate["flagged"]:
                    E.log("refusal", reason="duplicate or reused photo consistency warning",
                          evidence=duplicate, case_id=case_id)
            if guard["flagged"]:
                E.log("refusal", reason="input guard warning", evidence=guard, case_id=case_id)
    case = db.get_case(case_id)
    case.setdefault("inputs", []).extend(db.case_inputs(case_id))
    db.save_case(case_id, case)
    return {"case_id": case_id, "arrival_orders": items, "inputs": db.case_inputs(case_id),
            "guard": "Input guard evaluated"}

@app.get("/api/case/{case_id}/export")
def export_case(case_id: str):
    from . import db
    case = db.get_case(case_id)
    if case is None:
        raise HTTPException(status_code=404, detail="case not found")
    case["inputs"] = db.case_inputs(case_id)
    case["synthetic"] = True
    case["evidence"] = E.STATE["case"]
    return case

@app.post("/api/case/{case_id}/answer")
def answer_question(case_id: str, payload: dict):
    from . import db
    case = db.get_case(case_id)
    if case is None:
        raise HTTPException(status_code=404, detail="case not found")
    evidence = {
        "value": payload.get("answer", ""),
        "source": "human-confirmed answer",
        "extraction_method": "user confirmed",
        "confidence": 1.0,
        "status": "VERIFIED",
        "what_changes_decision": "answer was user-confirmed",
    }
    case.setdefault("evidence", []).append(evidence)
    case.setdefault("questions", []).append({"question": payload.get("question", ""), "answer": payload["answer"], "status": "VERIFIED"})
    db.save_case(case_id, case)
    E.log("user_confirmed_evidence", case_id=case_id, reason="human answered targeted question", evidence=evidence)
    return {"case_id": case_id, "evidence": evidence}

@app.post("/api/approve/{i}")
def approve(i: int, payload: Approval):
    return E.approve(i, payload.role, payload.by)

@app.post("/api/reject/{i}")
def reject(i: int, payload: Approval):
    return E.reject(i, payload.role, payload.by, payload.reason)

@app.get("/api/refusals")
def refusals():
    held = [a for a in E.STATE["audit"] if a.get("action") in ("refusal", "guard_decision") or a.get("reason")]
    return {"refusals": held}

@app.post("/api/demo")
def demo():
    from .demo import run_demo
    return run_demo()

@app.post("/api/audio/transcribe")
async def transcribe_audio(file: UploadFile = File(...)):
    raw = await file.read()
    return E.transcribe_audio_stub(raw)

@app.post("/api/field/ndvi")
async def field_ndvi(file: UploadFile = File(...)):
    raw = await file.read()
    text = raw.decode("utf-8", "replace")
    rows = list(csv.DictReader(io.StringIO(text)))
    points = []
    for row in rows:
        try:
            points.append({"date": row.get("date", ""), "ndvi": float(row.get("ndvi", ""))})
        except Exception:
            continue
    if len(points) < 2:
        return {"status": "UNKNOWN", "question": "Upload a CSV with at least two date,ndvi rows.", "synthetic": True}
    before, after = points[0]["ndvi"], points[-1]["ndvi"]
    drop = (before - after) / before * 100 if before else 0
    return {"status": "LIKELY", "before": before, "after": after, "drop_percent": round(drop, 2),
            "points": points, "consistency_signal": True,
            "disclaimer": "Consistency signal, not proof.", "synthetic": True}
app.mount("/", StaticFiles(directory=os.path.join(os.path.dirname(__file__), "..", "static"), html=True))
