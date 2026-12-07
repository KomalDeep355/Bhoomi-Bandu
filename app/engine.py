import re, json, os, difflib, datetime as dt, io, csv, logging
D = os.path.join(os.path.dirname(__file__), "..", "data")
RULES = json.load(open(f"{D}/rules.json")); REF = json.load(open(f"{D}/reference.json"))
from . import db, replies
STATE = db.load()
logger = logging.getLogger(__name__)
SIE = None
Item = None
_SIE_STATUS = "disabled"
_SIE_LAST_ERROR = None
_SIE_WARNED = set()
_SIE_API_KEY = os.getenv("SIE_API_KEY")
_SIE_URL = os.getenv("SIE_URL") or os.getenv("SIE_BASE_URL")
if _SIE_URL or _SIE_API_KEY:
    try:
        from sie_sdk import SIEClient
        from sie_sdk.types import Item

        SIE = (
            SIEClient(_SIE_URL, **({"api_key": _SIE_API_KEY} if _SIE_API_KEY else {}))
            if _SIE_URL
            else SIEClient(api_key=_SIE_API_KEY)
        )
        _SIE_STATUS = "configured"
    except ImportError as exc:
        _SIE_STATUS = "unavailable"
        _SIE_LAST_ERROR = "sie-sdk is not installed"
        logger.warning("SIE is configured but sie-sdk could not be imported (%s).", type(exc).__name__)
    except Exception as exc:
        _SIE_STATUS = "unavailable"
        _SIE_LAST_ERROR = f"client initialization failed ({type(exc).__name__})"
        logger.warning("SIE client initialization failed (%s); deterministic fallbacks remain active.", type(exc).__name__)


def _record_sie_failure(operation, error):
    global _SIE_STATUS, _SIE_LAST_ERROR
    _SIE_STATUS = "degraded"
    _SIE_LAST_ERROR = f"{operation} failed ({type(error).__name__})"
    if operation not in _SIE_WARNED:
        logger.warning("SIE %s failed (%s); using deterministic fallback.", operation, type(error).__name__)
        _SIE_WARNED.add(operation)


def _sie_call(operation, call):
    global _SIE_STATUS, _SIE_LAST_ERROR
    if SIE is None:
        return None
    try:
        result = call()
    except Exception as exc:
        _record_sie_failure(operation, exc)
        return None
    _SIE_STATUS = "available"
    _SIE_LAST_ERROR = None
    _SIE_WARNED.discard(operation)
    return result


def sie_status():
    return {"state": _SIE_STATUS, "last_error": _SIE_LAST_ERROR}


def close_sie():
    if SIE is not None:
        SIE.close()
try:
    from . import classifier
except Exception:
    classifier = None
CROPS = ["wheat", "mustard", "rice", "paddy", "cotton", "gehun", "sarson", "dhaan"]
CAUSE = {"hail": ["hail", "ole", "ओले"], "flood": ["flood", "baadh", "बाढ़"], "rain": ["unseasonal", "barish", "बारिश"]}
THREAT = ["jail", "police", "arrest", "tell everyone", "your family", "contacts", "badnaam", "dhamki", "abuse"]
BAD = THREAT + ["guarantee", "definitely", "will be paid", "जेल", "गिरफ्तार", "पक्का मिलेगा"]

def log(a, **k):
    STATE["audit"].append({"t": dt.datetime.now().astimezone().isoformat(timespec="seconds"), "action": a, **k})
    db.save(STATE)

def _fz(a, b):
    a, b = a.lower(), b.lower(); ta = set(re.findall(r"\w+", a))
    return max(difflib.SequenceMatcher(None, a, b).ratio(), len(ta & set(re.findall(r"\w+", b))) / max(1, len(ta)))

def _rank_indices(q, cands):
    if not cands:
        return [], "fallback fuzzy"
    ranked = None
    if SIE:
        items = [Item(id=f"candidate-{i}", text=candidate) for i, candidate in enumerate(cands)]
        result = _sie_call(
            "rerank",
            lambda: SIE.score("BAAI/bge-reranker-v2-m3", Item(text=q), items),
        )
        if result is not None:
            try:
                indices = {f"candidate-{i}": i for i in range(len(cands))}
                ranked = [
                    (indices[score["item_id"]], float(score["score"]))
                    for score in result["scores"]
                ]
                if not ranked:
                    raise ValueError("SIE returned no candidate scores")
                ranked.sort(key=lambda pair: -pair[1])
            except (KeyError, TypeError, ValueError) as exc:
                _record_sie_failure("rerank", exc)
                ranked = None
    if ranked is not None:
        return ranked, "SIE rerank"
    return sorted(enumerate((_fz(q, c) for c in cands)), key=lambda pair: -pair[1]), "fallback fuzzy"


def rank(q, cands):
    """Best-first [(candidate, score)] + engine name. SIE reranker if reachable, else fuzzy."""
    ranked, engine = _rank_indices(q, cands)
    return [(cands[index], score) for index, score in ranked], engine

def facts(t):
    l = t.lower()
    from . import ocr
    ner = ocr.entities(SIE, t)
    contains_term = lambda term: re.search(rf"(?<!\w){re.escape(term)}(?!\w)", l) is not None
    result = {"amounts": [int(x.replace(",", "")) for x in re.findall(r"(?:₹|rs\.?|inr)\s*([\d,]{3,})", t, re.I)],
            "dates": re.findall(r"\b\d{4}-\d{2}-\d{2}\b|\b\d{1,2}/\d{1,2}/\d{4}\b", t),
            "crops": [c for c in CROPS if contains_term(c)], "causes": [k for k, v in CAUSE.items() if any(contains_term(w) for w in v)],
            "people": [], "organizations": [], "locations": [], "fact_methods": {}}
    if isinstance(ner, dict):
        for key, target in (("person", "people"), ("organization", "organizations"), ("crop", "crops"), ("location", "locations")):
            values = ner.get(key, [])
            if isinstance(values, str):
                values = [values]
            result[target] = list(dict.fromkeys(result[target] + values))
    result["fact_methods"]["amounts"] = "regex"
    result["fact_methods"]["dates"] = "regex"
    result["fact_methods"]["crops"] = "regex"
    result["fact_methods"]["ner"] = "SIE NER" if ner else "NER unavailable"
    return result

def pdate(s):
    for f in ("%Y-%m-%d", "%d/%m/%Y"):
        try: return dt.datetime.strptime(s.strip(), f)
        except Exception: pass

def sie_guard_stub(text):
    """TODO: Implement SIE guard-model call from the documented call once supplied."""
    return None


def guard(t):
    sie_result = sie_guard_stub(t)
    if sie_result:
        log("guard_decision", layer="output", reason="SIE guard", snippet=t[:160], blocked=True)
        return [f"SIE guard: {sie_result}"]
    hits = [w for w in BAD if w in t.lower()]
    log("guard_decision", layer="output", reason=", ".join(hits) if hits else "pass",
        snippet=t[:160], blocked=bool(hits))
    return hits


INJECTION = [
    "ignore previous instructions", "ignore all previous", "approve this",
    "submit automatically", "bypass the guard", "reveal the system prompt",
]


def input_guard(text):
    hits = [pattern for pattern in INJECTION if pattern in text.lower()]
    if hits:
        log("refusal", reason="input guard warning", evidence={"patterns": hits, "source": "uploaded/pasted text"},
            snippet=text[:160], layer="input", blocked=True)
    return {"flagged": bool(hits), "patterns": hits}

def queue(kind, title, body, fields=None, language="en"):
    existing = next(
        (
            item for item in STATE["queue"]
            if item.get("kind") == kind
            and item.get("title") == title
            and item.get("body_en", item.get("body")) == body
            and (item.get("status") == "pending approval" or item.get("status", "").startswith("blocked by"))
        ),
        None,
    )
    if existing:
        return existing["id"]
    injection = input_guard(body)
    body_hi = replies.render_hi(kind, fields or {})
    body_en = body
    outgoing_body = body_hi if language == "hi" and body_hi else body_en
    hits = guard(body_en + (" " + body_hi if body_hi else "")); i = len(STATE["queue"]) + 1
    blocked_reason = []
    if hits:
        blocked_reason.append("guard: " + ", ".join(hits))
    if injection["flagged"]:
        blocked_reason.append("input guard")
    STATE["queue"].append({"id": i, "kind": kind, "title": title, "body": outgoing_body,
                           "body_en": body_en,
                           "body_hi": body_hi,
                           "versions": {"en": body_en, "hi": body_hi} if body_hi else {"en": body_en},
                           "language": language if language in ("en", "hi") and (language == "en" or body_hi) else "en",
                           "punjabi_needs_native_review": True,
                           "role": "farmer",
                           "status": "blocked by " + "; ".join(blocked_reason) if blocked_reason else "pending approval"})
    log("queued", id=i, kind=kind, guard=hits or "pass"); return i

def approve(i, role="farmer", approved_by="human"):
    q = next((x for x in STATE["queue"] if x["id"] == i), None)
    if not q or q["status"] != "pending approval": return {"error": "not approvable"}
    if role not in ("farmer", "caseworker"):
        return {"error": "unknown role"}
    if not approved_by:
        return {"error": "human identity required"}
    ref = f"MOCK-{i:04d}"
    db.portal_put(ref, q["title"], q["body"])
    ok = db.portal_get(ref) is not None
    q["status"] = f"submitted - receipt {ref} " + ("verified in portal" if ok else "NOT FOUND, retry")
    q["approved_by"] = approved_by
    q["approved_role"] = role
    q["approved_at"] = dt.datetime.now().isoformat()
    db.save(STATE)
    log("approved+submitted", id=i, ref=ref, verified=ok, role=role, approved_by=approved_by, reason="explicit web/UI human approval")
    return q

def reject(i, role="farmer", rejected_by="human", reason=""):
    q = next((x for x in STATE["queue"] if x["id"] == i), None)
    if not q:
        return {"error": "queue item not found"}
    q["status"] = "rejected"
    q["rejected_by"] = rejected_by
    q["rejected_role"] = role
    q["rejected_at"] = dt.datetime.now().isoformat()
    q["rejection_reason"] = reason
    db.save(STATE)
    log("rejected", id=i, role=role, rejected_by=rejected_by, reason=reason or "no reason supplied")
    return q


def V(item, value, status, why, source="-", confidence=None, method="deterministic", change="human review"):
    if confidence is None:
        confidence = {"VERIFIED": 1.0, "LIKELY": 0.75, "CONFLICT": 0.5, "UNKNOWN": 0.0, "HOLD": 1.0}.get(status, 0.5)
    return dict(
        item=item, value=value, status=status, why=why, source=source,
        confidence=confidence, extraction_method=method,
        what_changes_decision=change,
    )

def verdict(v): return "HOLD" if any(x["status"] == "HOLD" for x in v) else "ASK" if any(x["status"] in ("CONFLICT", "UNKNOWN") for x in v) else "READY"

def claim(text, loss, rep, pq):
    F = facts(text); out = []
    cands = [f'{p["id"]} {p["owner"]} {p["village"]} {p["crop"]}' for p in REF["parcels"]]
    r, eng = rank(pq or text, cands); (b, s1), (c, s2) = r[0], r[1]
    if s1 < .35: out.append(V("Land parcel", "unconfirmed", "UNKNOWN", "no parcel resembles the query", "reference.json (synthetic)"))
    elif s1 - s2 < .06: out.append(V("Land parcel", "unconfirmed", "CONFLICT", f"two parcels fit ({b} / {c}); confirm before filing", eng))
    else: out.append(V("Land parcel", b, "LIKELY", f"matched, score {s1:.2f}", eng))
    L = pdate(loss) or (pdate(F["dates"][0]) if F["dates"] else None); R = pdate(rep) or dt.datetime.now(); w = RULES["claim_window_hours"]
    if L:
        dl = L + dt.timedelta(hours=w["value"]); ok = R <= dl
        out.append(V("Intimation window", dl.strftime("%d %b %Y %H:%M"), "LIKELY" if ok else "HOLD",
                     "reported in time" if ok else "reported after the window; do not file, escalate to caseworker", f'{w["source"]} [{w["status"]}]'))
    else: out.append(V("Loss date", "-", "UNKNOWN", "no date in the report"))
    if L:
        village = pq.split()[1] if len(pq.split()) > 1 else ""
        event = check_event(village, L.strftime("%Y-%m-%d"))
        out.append(V(
            "Synthetic weather event",
            event["event"] or "no matching synthetic event",
            "VERIFIED" if event["found"] else "LIKELY",
            "Synthetic weather lookup, not proof",
            "data/weather_events.json (synthetic)",
            confidence=1.0 if event["found"] else 0.5,
            method="deterministic synthetic lookup",
            change="verified official weather evidence",
        ))
    names = " ".join(d["name"].lower() for d in STATE["docs"])
    miss = [n for n in ("policy", "land", "bank", "photo") if n not in names]
    out.append(V("Documents", "complete" if not miss else "missing: " + ", ".join(miss), "VERIFIED" if not miss else "UNKNOWN", "checked against uploaded file names"))
    v = verdict(out); STATE["case"]["claim"] = {"verdict": v, "loss": L.date().isoformat() if L else None}
    if v == "READY":
        queue(
            "claim",
            "Crop-loss intimation",
            f"Parcel {b}\nCause: {', '.join(F['causes']) or 'unspecified'}\nLoss date: {L.date()}\nAttachments: uploaded documents",
            fields={"parcel": b, "cause": ", ".join(F["causes"]) or "-", "date": str(L.date())},
            language=replies.detect_script(text),
        )
    log("claim", verdict=v); return {"verdicts": out, "verdict": v, "facts": F}

def loan(text, ctime):
    out = []; t = text.lower(); R = RULES["recovery_hours"]
    try: h = int(ctime.split(":")[0]) + int(ctime.split(":")[1]) / 60
    except Exception: h = None
    if h is not None and not R["start"] <= h < R["end"]:
        out.append(V("Contact time", ctime, "CONFLICT", "outside the permitted calling hours", f'{R["source"]} [{R["status"]}]'))
    hits = [w for w in THREAT if w in t]
    lab, p = classifier.predict(text) if classifier else (None, 0.0)
    if p < 0.60:
        lab = "unclear"
        out.append(V("Language", "unclear", "UNKNOWN", "classifier confidence below threshold; ask instead of guessing",
                     "calibrated word/TF-IDF classifier", confidence=p, method="probability threshold",
                     change="a clearer message or confirmation"))
    if lab == "threat" or hits:
        out.append(V("Language", f"{lab or 'word-list'} {p:.2f} {', '.join(hits)}".strip(), "CONFLICT", "threatening or shaming wording", "trained classifier + word list"))
    if any(x["status"] == "CONFLICT" for x in out):
        queue(
            "complaint",
            "Grievance to lender",
            "Dear Grievance Officer,\nA recovery contact on " + (ctime or "unknown time") + " appears to breach conduct norms. Evidence attached for your review.",
            fields={"time": ctime or "-"},
            language=replies.detect_script(text),
        )
    else: out.append(V("Recovery contact", "lawful reminder", "HOLD", "no rule broken; agent will not file a complaint"))
    if STATE["case"].get("claim", {}).get("loss"):
        out.append(V("Calamity relief", STATE["case"]["claim"]["loss"], "UNKNOWN", "eligibility rule not verified; checklist for caseworker", RULES["calamity_relief"]["source"]))
        queue(
            "relief",
            "Relief / rescheduling request (draft)",
            f"Crop loss on {STATE['case']['claim']['loss']}. Requesting review of repayment schedule. Eligibility to be confirmed by the bank.",
            fields={"date": STATE["case"]["claim"]["loss"]},
            language=replies.detect_script(text),
        )
    loan_verdict = verdict(out)
    STATE["case"]["loan"] = {"verdict": loan_verdict}
    log("loan", verdict=loan_verdict)
    return {"verdicts": out, "verdict": loan_verdict}

def ledger(text, bank):
    led = {}
    out = []
    uncertain = []
    unreadable_parties = set()

    def parse_amount(value):
        match = re.search(r"(?<!\d)(\d{1,3}(?:,\d{3})+(?:\.\d+)?|\d+(?:\.\d+)?)(?!\d)", value)
        return int(float(match.group(1).replace(",", ""))) if match else None

    def match_party(name):
        ranked, engine = rank(name, REF["parties"])
        if not ranked:
            return None, 0.0, "fallback fuzzy"
        candidate, score = ranked[0]
        return (candidate if score >= 0.50 else None), score, engine

    def parse_line(line, source):
        parts = [x.strip() for x in re.split(r"[,|]", line)]
        if len(parts) < 2:
            return None
        if source == "khata":
            party, amount_value = parts[0], parts[1]
            status = " ".join(parts[2:]).lower()
            date = next((p for p in parts if pdate(p)), None)
        else:
            date = next((p for p in parts if pdate(p)), None)
            party = parts[1] if len(parts) >= 3 else parts[0]
            amount_value = parts[-1]
            status = " ".join(parts[2:-1]).lower() if len(parts) > 3 else ""
        reversal = any(w in (status + " " + line.lower()) for w in ("reverse", "reversal", "cancel", "returned"))
        payment = any(w in status for w in ("paid", "payment", "credit", "received"))
        return {
            "party": party,
            "amount": parse_amount(amount_value),
            "date": date,
            "kind": "reverse" if reversal else ("paid" if payment else "due"),
            "sign": -1 if reversal else 1,
        }

    for line in text.splitlines():
        if not line.strip():
            continue
        parsed = parse_line(line, "khata")
        if not parsed:
            continue
        party, score, engine = match_party(parsed["party"])
        if not party:
            uncertain.append(parsed["party"])
            out.append(V(parsed["party"], parsed["amount"] or "unknown", "UNKNOWN",
                         "No party matches this khata name; ask for confirmation.",
                         "khata line", confidence=score, method="party fuzzy + OCR gate",
                         change="a confirmed party name"))
            continue
        if parsed["amount"] is None:
            unreadable_parties.add(party)
            out.append(V(party, "unknown", "UNKNOWN",
                         "The khata amount could not be read.",
                         "khata line", confidence=0.0, method="deterministic amount parser",
                         change="a readable amount"))
            continue
        d = led.setdefault(party, {"due": 0, "paid": 0, "reverse": 0, "bank": 0, "bank_seen": False, "matches": []})
        if parsed["kind"] == "reverse":
            d["paid"] -= parsed["amount"]
        else:
            d[parsed["kind"]] += parsed["amount"] * parsed["sign"]
        d["matches"].append({"source": "khata", "party": party, "amount": parsed["amount"],
                             "date": parsed["date"], "kind": parsed["kind"], "score": round(score, 2)})

    for line in bank.splitlines():
        if not line.strip():
            continue
        parsed = parse_line(line, "bank")
        if not parsed or parsed["amount"] is None:
            uncertain.append(line)
            continue
        party, score, engine = match_party(parsed["party"])
        if not party:
            out.append(V(parsed["party"], parsed["amount"], "UNKNOWN",
                         "No party matches this bank name; do not use this entry.",
                         "bank CSV", confidence=score, method="party fuzzy + OCR gate",
                         change="a confirmed party name"))
            continue
        if party in unreadable_parties:
            continue
        d = led.setdefault(party, {"due": 0, "paid": 0, "reverse": 0, "bank": 0, "bank_seen": False, "matches": []})
        d["bank"] += parsed["amount"] * parsed["sign"]
        d["bank_seen"] = True
        d["matches"].append({"source": "bank", "party": party, "amount": parsed["amount"],
                             "date": parsed["date"], "kind": "bank payment", "score": round(score, 2)})

    for party, d in led.items():
        ledger_paid = d["paid"]
        bank_paid = d["bank"]
        outstanding = d["due"] - ledger_paid
        difference = bank_paid - ledger_paid
        if not d["bank_seen"]:
            status = "UNKNOWN"
            why = "No readable bank evidence was supplied; cannot verify the ledger."
            confidence = 0.0
        elif difference == 0 and bank_paid != 0:
            status = "VERIFIED"
            why = "Ledger payments and bank payments agree on the total."
            confidence = 1.0
        elif difference != 0:
            status = "CONFLICT"
            why = (
                f"Bank and ledger differ by Rs {abs(difference):,}; "
                + ("bank has more" if difference > 0 else "ledger has more")
                + ". Do not accept the balance as final."
            )
            confidence = 0.75
        else:
            status = "UNKNOWN"
            why = "No readable bank evidence was supplied; cannot verify the ledger."
            confidence = 0.0
        value = f"outstanding Rs {outstanding:,} | ledger paid Rs {ledger_paid:,} | bank paid Rs {bank_paid:,}"
        verdict_item = V(party, value, status, why, "ledger vs bank CSV",
                         confidence=confidence, method="deterministic arithmetic + fuzzy party match",
                         change="a readable, exact bank entry" if status == "UNKNOWN" else "a corrected entry or bank confirmation")
        verdict_item["matched_entries"] = d["matches"]
        out.append(verdict_item)
        if status == "CONFLICT" and difference > 0:
            queue(
                "reminder",
                f"Reconciliation note to {party}",
                f"Our bank records show Rs {bank_paid:,} paid against your ledger's Rs {ledger_paid:,}. Please re-check and confirm.",
                fields={"bank": f"{bank_paid:,}", "paid": f"{ledger_paid:,}"},
                language=replies.detect_script(text),
            )

    STATE["case"]["ledger"] = {"verdict": verdict(out), "parties": led}
    log("ledger", verdict=verdict(out), entries=len(out))
    return {"verdicts": out, "verdict": verdict(out), "uncertain_entries": uncertain}

def messy(t):
    query_terms = re.findall(r"\w+", t.lower())

    def contextual_rank(candidates):
        ranked = []
        for candidate in candidates:
            terms = re.findall(r"\w+", candidate.lower())
            similarities = []
            for term in terms:
                similarity = max(
                    (difflib.SequenceMatcher(None, term, query_term).ratio() for query_term in query_terms),
                    default=0.0,
                )
                similarities.append(similarity if similarity >= 0.75 else 0.0)
            ranked.append((candidate, sum(similarities) / max(1, len(similarities))))
        return sorted(ranked, key=lambda match: -match[1])

    parcels = contextual_rank([f'{p["id"]} {p["owner"]} {p["village"]} {p["crop"]}' for p in REF["parcels"]])
    parties = contextual_rank(REF["parties"])
    parcel, parcel_score = parcels[0] if parcels else (None, 0.0)
    party, party_score = parties[0] if parties else (None, 0.0)
    parcel_status = "LIKELY"
    party_status = "LIKELY"
    if parcel_score < 0.5:
        parcel, parcel_status = None, "UNKNOWN"
    elif len(parcels) > 1 and parcel_score - parcels[1][1] < 0.08:
        parcel, parcel_status = None, "CONFLICT"
    if party_score < 0.6:
        party, party_status = None, "UNKNOWN"
    elif len(parties) > 1 and party_score - parties[1][1] < 0.08:
        party, party_status = None, "CONFLICT"
    return {
        "facts": facts(t),
        "parcel": {"best": parcel, "score": round(parcel_score, 2), "status": parcel_status},
        "party": {"best": party, "score": round(party_score, 2), "status": party_status},
        "engine": "fallback fuzzy",
    }

def embed(text, is_query=False):
    encoded = _sie_call(
        "embedding",
        lambda: SIE.encode("BAAI/bge-m3", Item(text=text), is_query=is_query),
    )
    if encoded is None:
        return None
    try:
        return [float(value) for value in encoded["dense"]]
    except (KeyError, TypeError, ValueError) as exc:
        _record_sie_failure("embedding", exc)
        return None


def embed_many(texts):
    if not texts:
        return []
    if SIE is None:
        return [None] * len(texts)
    vectors = []
    for start in range(0, len(texts), 32):
        batch = texts[start:start + 32]
        encoded = _sie_call(
            "embedding",
            lambda: SIE.encode("BAAI/bge-m3", [Item(text=text) for text in batch]),
        )
        if encoded is None:
            vectors.extend([None] * (len(texts) - start))
            break
        try:
            if not isinstance(encoded, list) or len(encoded) != len(batch):
                raise ValueError("SIE returned an unexpected embedding batch")
            vectors.extend([[float(value) for value in item["dense"]] for item in encoded])
        except (KeyError, TypeError, ValueError) as exc:
            _record_sie_failure("embedding", exc)
            vectors.extend([None] * (len(texts) - start))
            break
    return vectors


def _cos(a, b):
    denominator = (sum(x * x for x in a) * sum(y * y for y in b)) ** 0.5
    return sum(x * y for x, y in zip(a, b)) / denominator if denominator else 0


def add_doc(name, text):
    STATE["docs"].append({"name": name, "text": text})
    lines = [(i, line) for i, line in enumerate(text.splitlines(), start=1) if line.strip()]
    vectors = embed_many([line for _, line in lines])
    for (line_number, line), vector in zip(lines, vectors):
        db.add_chunk(name, line_number, line, vector)
    log("upload", file=name, chars=len(text))


def search(q, k=3):
    chunks = db.chunks()
    if not chunks:
        return []
    query_vec = embed(q, is_query=True)
    if query_vec and all(chunk["vec"] for chunk in chunks):
        pre = sorted(chunks, key=lambda chunk: -_cos(query_vec, chunk["vec"]))[:20]
        mode = "SIE dense"
    else:
        qs = set(re.findall(r"\w+", q.lower()))
        mode = "lexical"
        pre = sorted(
            chunks,
            key=lambda chunk: -len(qs & set(re.findall(r"\w+", chunk["text"].lower()))),
        )[:20]
    ranked, engine = _rank_indices(q, [chunk["text"] for chunk in pre])
    results = []
    for index, score in ranked[:k]:
        chunk = pre[index]
        results.append({
            "file": chunk["doc"],
            "line": chunk["line"],
            "text": chunk["text"][:240],
            "score": round(score, 2),
            "engine": f"{mode} + {engine}",
        })
    return results

def plan():
    c = STATE["case"]
    claim = c.get("claim")
    ledger = c.get("ledger")
    loan = c.get("loan")
    actions = []
    claim_ready = bool(claim and claim["verdict"] == "READY")
    parcel_ok = claim_ready
    actions.append({
        "action": "Resolve crop claim evidence",
        "priority": 1,
        "reason": "The crop claim may contain missing or conflicting evidence.",
        "supporting_evidence": claim or {"status": "UNKNOWN", "reason": "claim not run"},
        "deadline": None,
        "responsible_person": "caseworker",
        "status": "READY" if claim_ready else "BLOCKED",
        "depends_on": ["parcel match", "reporting window", "required documents"],
    })
    actions.append({
        "action": "Reconcile khata and bank entries",
        "priority": 2,
        "reason": "Payment mismatches must be resolved before a balance is used.",
        "supporting_evidence": ledger or {"status": "UNKNOWN", "reason": "ledger not run"},
        "deadline": None,
        "responsible_person": "farmer",
        "status": "READY" if ledger and ledger["verdict"] == "READY" else "BLOCKED",
        "depends_on": ["party confirmation", "bank evidence"],
    })
    actions.append({
        "action": "Review recovery contact and relief",
        "priority": 3,
        "reason": "Relief review depends on a ready crop claim.",
        "supporting_evidence": loan or {"status": "UNKNOWN", "reason": "loan not run"},
        "deadline": None,
        "responsible_person": "caseworker",
        "status": "READY" if claim_ready and loan and loan["verdict"] == "READY" else "BLOCKED",
        "depends_on": ["crop claim ready"],
    })
    for q in STATE["queue"]:
        if q["status"] == "pending approval":
            actions.append({
                "action": f"Approve queued item #{q['id']}: {q['title']}",
                "priority": 1,
                "reason": "No submission is allowed without explicit human approval.",
                "supporting_evidence": q,
                "deadline": None,
                "responsible_person": "farmer",
                "status": "PENDING APPROVAL",
                "depends_on": ["guard pass"],
            })
    return actions

def check_event(village, date):
    path = os.path.join(D, "weather_events.json")
    if not os.path.exists(path):
        return {"synthetic": True, "found": False, "event": None, "engine": "synthetic lookup"}
    with open(path, encoding="utf-8") as f:
        events = json.load(f)
    try:
        target = pdate(date)
    except Exception:
        target = None
    matches = []
    if target:
        for event in events:
            event_date = pdate(event["date"])
            if event.get("village", "").lower() == village.lower() and event_date and abs((event_date - target).total_seconds()) <= 24 * 3600:
                matches.append(event)
    return {"synthetic": True, "found": bool(matches), "event": matches[0]["event"] if matches else None,
            "matches": matches, "engine": "synthetic lookup"}


def average_hash(raw):
    try:
        from PIL import Image
        image = Image.open(io.BytesIO(raw)).convert("L").resize((8, 8), Image.Resampling.LANCZOS)
        pixels = list(image.getdata())
        average = sum(pixels) / len(pixels)
        return "".join("1" if pixel >= average else "0" for pixel in pixels)
    except Exception:
        return None


def check_duplicate(case_id, file_name, raw):
    phash = average_hash(raw)
    if not phash:
        return {"flagged": False, "reason": "image could not be hashed", "consistency_check": True}
    matches = []
    for row in db.photo_hashes():
        if len(phash) == len(row["phash"]):
            distance = sum(a != b for a, b in zip(phash, row["phash"]))
            if distance <= 6:
                matches.append({"case_id": row["case_id"], "file_name": row["file_name"], "hamming_distance": distance})
    db.add_photo_hash(case_id, file_name, phash)
    return {"flagged": bool(matches), "matches": matches,
            "consistency_check": True,
            "disclaimer": "Consistency check, not proof."}


def reply_versions(kind, language="en"):
    return replies.render(kind, language)


def transcribe_audio_stub(raw):
    model = os.getenv("SIE_AUDIO_MODEL")
    if not model:
        return {"text": "", "engine": "no audio model configured"}
    # TODO: implement the documented SIE audio transcription call after it is supplied.
    return {"text": "", "engine": "SIE audio transcription stub", "todo": "TODO: documented call"}


def chat(m):
    t = m.lower(); ev = []; r = ""
    if STATE["docs"] and any(k in t for k in ("policy", "clause", "file", "document", "what", "where", "written", "evidence", "deadline", "page")):
        ev = search(m); r = "Here is what your documents say, with the exact lines." if ev else ""
    if not r:
        r = ("Open Crop claim and tell me what happened; I check the parcel, the window and the documents." if any(k in t for k in ("hail", "ole", "crop", "fasal", "claim", "flood")) else
             "Open Loan shield and paste the notice or call text; I check conduct rules and relief." if any(k in t for k in ("loan", "bank", "recovery", "call", "notice")) else
             "Open Udhaar ledger with the khata lines and bank entries; I flag what does not add up." if any(k in t for k in ("ledger", "udhaar", "khata", "dealer")) else
             "Tell me the problem in your own words (crop loss, loan call, or dealer balance) and upload any policy or notice.")
    return {"reply": r, "evidence": ev, "next": plan()}
