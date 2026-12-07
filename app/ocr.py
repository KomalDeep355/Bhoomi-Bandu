"""Optional SIE OCR/NER helpers. All calls use the existing SIE SDK shapes."""

import logging
import os

logger = logging.getLogger(__name__)

try:
    from sie_sdk.types import Item
except Exception:
    Item = None


def to_markdown(engine, text):
    model = os.getenv("SIE_OCR_MODEL")
    if not engine or not model:
        return text
    try:
        return engine.extract(model, Item(text=text))["markdown"]
    except Exception as exc:
        logger.warning("SIE OCR failed (%s); keeping the original text.", type(exc).__name__)
        return text


def entities(engine, text):
    model = os.getenv("SIE_NER_MODEL")
    if not engine or not model:
        return {}
    try:
        return engine.extract(model, Item(text=text)).get("entities", {})
    except Exception as exc:
        logger.warning("SIE entity extraction failed (%s); keeping regex facts.", type(exc).__name__)
        return {}
