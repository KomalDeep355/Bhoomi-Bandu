import json
import os
import sqlite3
import datetime as dt
import uuid


P = os.getenv(
    "BHOOMI_DB",
    os.path.join(os.path.dirname(__file__), "..", "data", "bhoomi.db"),
)


def _c():
    c = sqlite3.connect(P)
    c.execute("create table if not exists kv(k text primary key, v text)")
    c.execute("create table if not exists chunks(doc text, line int, text text, vec text)")
    c.execute("create table if not exists portal(ref text primary key, title text, body text)")
    c.execute(
        "create table if not exists cases("
        "case_id text primary key, created_at text, data text)"
    )
    c.execute(
        "create table if not exists case_inputs("
        "id integer primary key autoincrement, case_id text, arrival_order integer,"
        "kind text, name text, text text, source text)"
    )
    c.execute(
        "create table if not exists photo_hashes("
        "case_id text, file_name text, phash text)"
    )
    return c


def load():
    c = _c()
    row = c.execute("select v from kv where k='state'").fetchone()
    c.close()
    return json.loads(row[0]) if row else {"docs": [], "queue": [], "audit": [], "case": {}}


def save(state):
    c = _c()
    c.execute("insert or replace into kv values('state', ?)", (json.dumps(state),))
    c.commit()
    c.close()


def add_chunk(doc, line, text, vec):
    c = _c()
    c.execute(
        "insert into chunks values(?,?,?,?)",
        (doc, line, text, json.dumps(vec) if vec else None),
    )
    c.commit()
    c.close()


def chunks():
    c = _c()
    rows = c.execute("select * from chunks").fetchall()
    c.close()
    return [
        {"doc": doc, "line": line, "text": text, "vec": json.loads(vec) if vec else None}
        for doc, line, text, vec in rows
    ]


def portal_put(ref, title, body):
    c = _c()
    c.execute("insert or replace into portal values(?,?,?)", (ref, title, body))
    c.commit()
    c.close()


def portal_get(ref):
    c = _c()
    row = c.execute("select title from portal where ref=?", (ref,)).fetchone()
    c.close()
    return row


def clear():
    c = _c()
    for table in ("kv", "chunks", "portal", "cases", "case_inputs", "photo_hashes"):
        c.execute(f"delete from {table}")
    c.commit()
    c.close()


def create_case():
    case_id = str(uuid.uuid4())
    c = _c()
    c.execute(
        "insert into cases(case_id,created_at,data) values(?,?,?)",
        (case_id, dt.datetime.now().isoformat(), json.dumps({"stages": {}, "evidence": [], "questions": []})),
    )
    c.commit()
    c.close()
    return case_id


def get_case(case_id):
    c = _c()
    row = c.execute("select data from cases where case_id=?", (case_id,)).fetchone()
    c.close()
    return json.loads(row[0]) if row else None


def save_case(case_id, data):
    c = _c()
    c.execute("update cases set data=? where case_id=?", (json.dumps(data), case_id))
    c.commit()
    c.close()


def add_case_input(case_id, kind, name, text, source):
    c = _c()
    row = c.execute("select coalesce(max(arrival_order),0)+1 from case_inputs where case_id=?", (case_id,)).fetchone()
    order = row[0]
    c.execute(
        "insert into case_inputs(case_id,arrival_order,kind,name,text,source) values(?,?,?,?,?,?)",
        (case_id, order, kind, name, text, source),
    )
    c.commit()
    c.close()
    return order


def case_inputs(case_id):
    c = _c()
    rows = c.execute(
        "select arrival_order,kind,name,text,source from case_inputs where case_id=? order by arrival_order",
        (case_id,),
    ).fetchall()
    c.close()
    return [
        {"arrival": arrival, "kind": kind, "name": name, "text": text, "source": source}
        for arrival, kind, name, text, source in rows
    ]


def add_photo_hash(case_id, file_name, phash):
    c = _c()
    c.execute("insert into photo_hashes(case_id,file_name,phash) values(?,?,?)", (case_id, file_name, phash))
    c.commit()
    c.close()


def photo_hashes(case_id=None):
    c = _c()
    if case_id:
        rows = c.execute("select case_id,file_name,phash from photo_hashes where case_id=?", (case_id,)).fetchall()
    else:
        rows = c.execute("select case_id,file_name,phash from photo_hashes").fetchall()
    c.close()
    return [{"case_id": case_id, "file_name": name, "phash": phash} for case_id, name, phash in rows]
