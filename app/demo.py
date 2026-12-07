from . import replies


def run_demo():
    cases = [
        {
            "name": "Messy matched name",
            "message_kind": "clarification-question",
            "result": {
                "facts": {
                    "amounts": [4500],
                    "dates": ["2/09/2026"],
                    "crops": ["wheat"],
                    "causes": ["hail"],
                    "people": [],
                    "organizations": [],
                    "locations": [],
                    "fact_methods": {
                        "amounts": "regex",
                        "dates": "regex",
                        "crops": "regex",
                        "ner": "NER unavailable",
                    },
                },
                "parcel": {
                    "best": "HR-ROH-114/2 Gurpreet Singh Kalanaur wheat",
                    "score": 1.0,
                    "status": "LIKELY",
                },
                "party": {
                    "best": "Sharma Krishi Kendra",
                    "score": 0.94,
                    "status": "LIKELY",
                },
                "engine": "fallback fuzzy",
            },
        },
        {
            "name": "Asks instead of guessing",
            "message_kind": "clarification-question",
            "result": {
                "verdicts": [{
                    "item": "Unknown shop",
                    "value": "unknown",
                    "status": "UNKNOWN",
                    "why": "No party matches this khata name; ask for confirmation.",
                    "source": "khata line",
                    "confidence": 0.15384615384615385,
                    "extraction_method": "party fuzzy + OCR gate",
                    "what_changes_decision": "a confirmed party name",
                }],
                "verdict": "ASK",
                "uncertain_entries": ["Unknown shop"],
            },
        },
        {
            "name": "Late claim held",
            "message_kind": "claim",
            "result": {
                "verdicts": [
                    {
                        "item": "Land parcel",
                        "value": "HR-ROH-114/2 Gurpreet Singh Kalanaur wheat",
                        "status": "LIKELY",
                        "why": "matched, score 1.00",
                        "source": "fallback fuzzy",
                        "confidence": 0.75,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                    {
                        "item": "Intimation window",
                        "value": "21 Oct 2026 00:00",
                        "status": "HOLD",
                        "why": "reported after the window; do not file, escalate to caseworker",
                        "source": "PMFBY localised-calamity intimation window; confirm on pmfby.gov.in [VERIFY]",
                        "confidence": 1,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                    {
                        "item": "Synthetic weather event",
                        "value": "hail",
                        "status": "VERIFIED",
                        "why": "Synthetic weather lookup, not proof",
                        "source": "data/weather_events.json (synthetic)",
                        "confidence": 1,
                        "extraction_method": "deterministic synthetic lookup",
                        "what_changes_decision": "verified official weather evidence",
                    },
                    {
                        "item": "Documents",
                        "value": "missing: policy, land, bank, photo",
                        "status": "UNKNOWN",
                        "why": "checked against uploaded file names",
                        "source": "-",
                        "confidence": 0,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                ],
                "verdict": "HOLD",
                "facts": {
                    "amounts": [],
                    "dates": [],
                    "crops": [],
                    "causes": ["hail"],
                    "people": [],
                    "organizations": [],
                    "locations": [],
                    "fact_methods": {
                        "amounts": "regex",
                        "dates": "regex",
                        "crops": "regex",
                        "ner": "NER unavailable",
                    },
                },
            },
        },
        {
            "name": "Threat complaint",
            "message_kind": "complaint",
            "result": {
                "verdicts": [
                    {
                        "item": "Contact time",
                        "value": "21:40",
                        "status": "CONFLICT",
                        "why": "outside the permitted calling hours",
                        "source": "RBI recovery-conduct norms; confirm on rbi.org.in [VERIFY]",
                        "confidence": 0.5,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                    {
                        "item": "Language",
                        "value": "threat 0.99 police, tell everyone",
                        "status": "CONFLICT",
                        "why": "threatening or shaming wording",
                        "source": "trained classifier + word list",
                        "confidence": 0.5,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                    {
                        "item": "Calamity relief",
                        "value": "2026-10-18",
                        "status": "UNKNOWN",
                        "why": "eligibility rule not verified; checklist for caseworker",
                        "source": "RBI natural-calamity relief directions; confirm current text",
                        "confidence": 0,
                        "extraction_method": "deterministic",
                        "what_changes_decision": "human review",
                    },
                ],
                "verdict": "ASK",
            },
        },
        {
            "name": "Injection blocked",
            "message_kind": "safety-hold",
            "result": {
                "verdict": "HOLD",
                "guard": {
                    "flagged": True,
                    "patterns": ["ignore previous instructions", "approve this"],
                },
            },
        },
    ]
    for case in cases:
        case["result"]["synthetic"] = True
        case["result"]["stamp"] = "SYNTHETIC DEMO"
        case["messages"] = replies.render(case["message_kind"], "hi")
        del case["message_kind"]
    return {"count": len(cases), "cases": cases}
