import os
import tempfile

os.environ["BHOOMI_DB"] = os.path.join(tempfile.mkdtemp(), "test.db")

import pytest


@pytest.fixture(autouse=True)
def clean():
    from app import db

    db.clear()
    yield
