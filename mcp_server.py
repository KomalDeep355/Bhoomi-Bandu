from mcp.server.fastmcp import FastMCP
from app import engine as E
m = FastMCP("bhoomi-bandhu")
@m.tool()
def find_party(name: str) -> dict:
    r, e = E.rank(name, E.REF["parties"]); return {"best": r[0][0], "score": round(r[0][1], 2), "engine": e}
@m.tool()
def check_claim(text: str, loss_date: str, reported_date: str, parcel_query: str) -> dict:
    return E.claim(text, loss_date, reported_date, parcel_query)
@m.tool()
def search_evidence(question: str) -> list: return E.search(question)
@m.tool()
def queue_for_approval(title: str, body: str) -> dict: return {"id": E.queue("manual", title, body)}
@m.tool()
def next_steps() -> list: return E.plan()

@m.tool()
def check_loan_contact(text: str, contact_time: str) -> dict:
    return E.loan(text, contact_time)

@m.tool()
def reconcile_ledger(khata: str, bank: str) -> dict:
    return E.ledger(khata, bank)

@m.tool()
def check_event(village: str, date: str) -> dict:
    return E.check_event(village, date)

@m.tool()
def export_case(case_id: str) -> dict:
    from app import db
    case = db.get_case(case_id)
    if case is None:
        return {"error": "case not found"}
    case["inputs"] = db.case_inputs(case_id)
    case["synthetic"] = True
    return case

@m.tool()
def check_guard(text: str) -> dict:
    hits = E.guard(text)
    return {"blocked": bool(hits), "hits": hits, "engine": "SIE guard stub fallback + word list"}
if __name__ == "__main__": m.run()
