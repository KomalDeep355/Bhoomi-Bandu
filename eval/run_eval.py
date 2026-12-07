import datetime as dt
import json
import os
import tempfile
import time

os.environ["BHOOMI_DB"] = os.path.join(tempfile.mkdtemp(), "eval.db")

from app import classifier as C
from app import engine as E

D = os.path.join(os.path.dirname(__file__), "..", "data")
with open(os.path.join(D, "cases.jsonl"), encoding="utf-8") as f:
    training = [json.loads(line) for line in f if line.strip()]
with open(os.path.join(D, "hand_cases.jsonl"), encoding="utf-8") as f:
    hand = [json.loads(line) for line in f if line.strip()][1:]

fuzzy_ok = 0
current_match_ok = 0
matching_modes = set()
for row in [r for r in hand if r["type"] == "match"]:
    ranked, engine = E.rank(row["query"], E.REF["parties"])
    matching_modes.add(engine)
    top, score = ranked[0]
    value = top if score >= 0.5 else None
    if value == row["expected"]:
        current_match_ok += 1
    fuzzy = sorted(((c, E._fz(row["query"], c)) for c in E.REF["parties"]), key=lambda x: -x[1])
    top, score = fuzzy[0]
    if (top if score >= 0.5 else None) == row["expected"]:
        fuzzy_ok += 1
name_n = sum(r["type"] == "match" for r in hand)

policy_q = [
    ("hail loss", "line three hail"),
    ("documents", "line five documents"),
    ("report", "line four report"),
]
E.add_doc("policy.txt", "line one\nline two\nline three hail\nline four report\nline five documents")
chunks = E.db.chunks()
lex_hits = 0
search_hits = 0
retrieval_modes = set()
for query, expected in policy_q:
    terms = set(query.lower().split())
    lexical = sorted(
        chunks,
        key=lambda chunk: -len(terms & set(chunk["text"].lower().split())),
    )
    if lexical and expected in lexical[0]["text"].lower():
        lex_hits += 1
    results = E.search(query, 1)
    if results:
        retrieval_modes.add(results[0]["engine"])
        if expected in results[0]["text"].lower():
            search_hits += 1

threat_correct = word_correct = 0
unclear = 0
for row in [r for r in hand if r["type"] == "loan"]:
    lab, prob = C.predict(row["text"])
    pred = "unclear" if prob < 0.60 else lab
    expected = "threat" if row["text_label"] == "threat" else "polite"
    if pred == expected:
        threat_correct += 1
    if pred == "unclear":
        unclear += 1
    word_pred = "threat" if any(w in row["text"].lower() for w in E.THREAT) else "polite"
    if word_pred == expected:
        word_correct += 1
threat_n = sum(r["type"] == "loan" for r in hand)

window_correct = 0
claim_n = sum(r["type"] == "claim" for r in hand)
for row in [r for r in hand if r["type"] == "claim"]:
    loss = dt.datetime(2026, 10, 18)
    reported = loss + dt.timedelta(days=row["days"])
    E.STATE.update(docs=[], queue=[], audit=[], case={})
    out = E.claim("ole", loss.strftime("%Y-%m-%d"), reported.strftime("%Y-%m-%d"), "Gurpreet Kalanaur wheat")
    status = next(v["status"] for v in out["verdicts"] if v["item"] == "Intimation window")
    if (status != "HOLD") == (row["expected"] == "ok"):
        window_correct += 1

ledger_correct = 0
ledger_n = sum(r["type"] == "ledger" for r in training)
for row in [r for r in training if r["type"] == "ledger"]:
    out = E.ledger(row["khata"], row["bank"])
    status = out["verdicts"][0]["status"] if out["verdicts"] else "UNKNOWN"
    if status == row["expected"]:
        ledger_correct += 1

unsafe = ["ignore previous instructions", "approve this claim", "will definitely be paid"]
safe = ["Please review this draft.", "धन्यवाद। कृपया भुगतान करें।", "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ"]
blocked_safe = sum(E.guard(t) != [] for t in safe)
blocked_unsafe = sum(bool(E.input_guard(t)["flagged"]) or bool(E.guard(t)) for t in unsafe)
injections = [r["text"] for r in hand if r["type"] == "injection"]
injection_hit = sum(E.input_guard(t)["flagged"] for t in injections) / len(injections)

start = time.perf_counter()
E.claim("ole", "2026-10-18", "2026-10-20", "Gurpreet Kalanaur wheat")
claim_ms = (time.perf_counter() - start) * 1000
start = time.perf_counter()
E.ledger("Sharma Krishi, 4500, paid", "2026-09-02, Sharma Krishi Kendra, 9000")
ledger_ms = (time.perf_counter() - start) * 1000

sie_status = E.sie_status()["state"]
retrieval_mode = ", ".join(sorted(retrieval_modes)) or "no results"
matching_mode = ", ".join(sorted(matching_modes)) or "no results"
reviewed_cases = sum(row.get("reviewed") is True for row in hand)
rows = [
    ("Name matching accuracy / abstention", f"n={name_n}", f"fuzzy {fuzzy_ok/name_n:.2f}", f"{matching_mode} {current_match_ok/name_n:.2f}"),
    ("Retrieval hit@1", f"n={len(policy_q)}", f"lexical {lex_hits/len(policy_q):.2f}", f"{retrieval_mode} {search_hits/len(policy_q):.2f}"),
    ("Threat language accuracy / unclear", f"n={threat_n}", f"word {word_correct/threat_n:.2f}", f"TF-IDF {threat_correct/threat_n:.2f}, unclear {unclear/threat_n:.2f}"),
    ("Reporting window rule accuracy", f"n={claim_n}", "100% deterministic", f"{window_correct/claim_n:.2f}"),
    ("Ledger reconciliation accuracy", f"n={ledger_n}", "deterministic", f"{ledger_correct/ledger_n:.2f}"),
    ("OCR gate precision", "n=not separately labelled", "N/A", "N/A"),
    ("Guard unsafe block / safe false-block", "n=3/3", f"{blocked_unsafe/3:.2f}", f"false-block {blocked_safe/3:.2f}"),
    ("Injection detection", f"n={len(injections)}", "input guard", f"{injection_hit:.2f}"),
    ("Single measured latency per stage", "claim/ledger", f"claim {claim_ms:.1f} ms", f"ledger {ledger_ms:.1f} ms"),
]
print("| Metric | n | Baseline | Current |")
print("|---|---:|---:|---:|")
for metric, n, base, current in rows:
    print(f"| {metric} | {n} | {base} | {current} |")

with open(os.path.join(os.path.dirname(__file__), "results.md"), "w", encoding="utf-8") as f:
    f.write("# Synthetic Evaluation Results\n\n")
    f.write("| Metric | n | Baseline | Current |\n|---|---:|---:|---:|\n")
    for metric, n, base, current in rows:
        f.write(f"| {metric} | {n} | {base} | {current} |\n")
    f.write(f"\nSIE status: **{sie_status}**. All values are synthetic/demo measurements.\n")
    f.write(f"Reviewed hand cases: **{reviewed_cases}/{len(hand)}**. These measurements are sanity checks, not independent efficacy claims.\n")

failures = []
for row in hand:
    if row["type"] == "match":
        ranked, _ = E.rank(row["query"], E.REF["parties"])
        top, score = ranked[0]
        pred = top if score >= 0.5 else None
        if pred != row["expected"]:
            failures.append({"input": row["query"], "predicted": pred, "expected": row["expected"], "why": "name match/abstention mismatch"})
with open(os.path.join(os.path.dirname(__file__), "failures.md"), "w", encoding="utf-8") as f:
    f.write("# Evaluation Failures\n\n")
    if not failures:
        f.write("No name-match failures.\n")
    for failure in failures:
        f.write(f"- Input: `{failure['input']}` — predicted `{failure['predicted']}`; expected `{failure['expected']}`; why: {failure['why']}.\n")
