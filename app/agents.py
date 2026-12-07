from . import engine as E


class ClaimAgent:
    def run(self, case):
        return E.claim(
            case.get("report", ""),
            case.get("loss_date", ""),
            case.get("reported_date", ""),
            case.get("parcel_hint", ""),
        )


class LedgerAgent:
    def run(self, case):
        return E.ledger(case.get("khata", ""), case.get("bank", ""))


class LoanAgent:
    def run(self, case):
        return E.loan(case.get("notice", ""), case.get("contact_time", ""))


def run_case(case):
    """Coordinator: claim first (loan relief needs the loss date), then ledger, then loan."""
    out = {}
    if case.get("report"):
        out["claim"] = ClaimAgent().run(case)
    if case.get("khata"):
        out["ledger"] = LedgerAgent().run(case)
    if case.get("notice"):
        out["loan"] = LoanAgent().run(case)
    return {"stages": out, "plan": E.plan(), "queue": E.STATE["queue"]}
