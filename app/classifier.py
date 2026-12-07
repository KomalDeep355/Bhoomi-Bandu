import json
import os

import joblib
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import GroupShuffleSplit
from sklearn.pipeline import make_pipeline
from sklearn.calibration import CalibratedClassifierCV

H = os.path.dirname(__file__)
DATA = os.path.join(H, "..", "data", "cases.jsonl")
MODEL = os.path.join(H, "..", "models", "loan_text.joblib")
_m = None


def _rows():
    with open(DATA, encoding="utf-8") as f:
        rows = [json.loads(line) for line in f if line.strip()]
    rows = [row for row in rows if row["type"] == "loan"]
    return [row["text"] for row in rows], [row["text_label"] for row in rows]


def _pipe():
    base = make_pipeline(
        TfidfVectorizer(analyzer="char_wb", ngram_range=(2, 4), min_df=2),
        LogisticRegression(max_iter=500, class_weight="balanced"),
    )
    return CalibratedClassifierCV(base, method="sigmoid", cv=3)


def heldout():
    """Held-out accuracy: classifier vs the old word list, same test split."""
    from app.engine import THREAT

    X, y = _rows()
    groups = [text[:24].lower() for text in X]
    splitter = GroupShuffleSplit(n_splits=1, test_size=0.3, random_state=7)
    train_idx, test_idx = next(splitter.split(X, y, groups=groups))
    train_x = [X[i] for i in train_idx]; test_x = [X[i] for i in test_idx]
    train_y = [y[i] for i in train_idx]; test_y = [y[i] for i in test_idx]
    pipe = _pipe().fit(train_x, train_y)
    clf = sum(x == z for x, z in zip(pipe.predict(test_x), test_y)) / len(test_x)
    word = sum(
        (
            "threat"
            if any(word in text.lower() for word in THREAT)
            else "polite"
        ) == label
        for text, label in zip(test_x, test_y)
    ) / len(test_x)
    return clf, word, len(test_x)


def train():
    clf, word, count = heldout()
    print(f"held-out n={count}: classifier {clf:.2f} vs word-list {word:.2f}")
    X, y = _rows()
    os.makedirs(os.path.dirname(MODEL), exist_ok=True)
    joblib.dump(_pipe().fit(X, y), MODEL)
    print("saved", MODEL)


def predict(text):
    global _m
    if _m is None and os.path.exists(MODEL):
        _m = joblib.load(MODEL)
    if _m is None:
        return None, 0.0
    probabilities = _m.predict_proba([text])[0]
    index = probabilities.argmax()
    return str(_m.classes_[index]), float(probabilities[index])


if __name__ == "__main__":
    train()
