"""Executable transaction lab; no broker, web server, or SMS provider required."""
import hashlib
import json
import sqlite3
import uuid
from contextlib import contextmanager


def connect(path=":memory:"):
    db = sqlite3.connect(path, isolation_level=None, timeout=5)
    db.row_factory = sqlite3.Row
    db.executescript("""
        CREATE TABLE IF NOT EXISTS requests (
            tenant TEXT, key TEXT, fingerprint TEXT NOT NULL,
            workflow_id TEXT NOT NULL, PRIMARY KEY (tenant, key)
        );
        CREATE TABLE IF NOT EXISTS workflows (
            id TEXT PRIMARY KEY, tenant TEXT NOT NULL,
            customer TEXT NOT NULL, due_at INTEGER NOT NULL,
            state TEXT NOT NULL CHECK (state IN ('waiting','ready','cancelled'))
        );
        CREATE INDEX IF NOT EXISTS due_work ON workflows(state, due_at);
        CREATE TABLE IF NOT EXISTS inbox (
            source TEXT, event_id TEXT, PRIMARY KEY (source, event_id)
        );
        CREATE TABLE IF NOT EXISTS outbox (
            id TEXT PRIMARY KEY, workflow_id TEXT NOT NULL,
            type TEXT NOT NULL, published INTEGER NOT NULL DEFAULT 0,
            UNIQUE (workflow_id, type)
        );
    """)
    return db


@contextmanager
def transaction(db):
    # SQLite serializes writers. PostgreSQL needs row locks/unique constraints.
    db.execute("BEGIN IMMEDIATE")
    try:
        yield
        db.execute("COMMIT")
    except BaseException:
        db.execute("ROLLBACK")
        raise


def create_workflow(db, tenant, key, customer, due_at):
    """One operation type: POST /workflows. Tenant comes from verified identity."""
    if not tenant or not key or not customer or type(due_at) is not int:
        raise ValueError("tenant, key, customer and integer UTC deadline required")
    canonical = json.dumps([customer, due_at], separators=(",", ":"))
    fingerprint = hashlib.sha256(canonical.encode()).hexdigest()
    with transaction(db):
        prior = db.execute(
            "SELECT * FROM requests WHERE tenant=? AND key=?", (tenant, key)
        ).fetchone()
        if prior:
            if prior["fingerprint"] != fingerprint:
                raise ValueError("idempotency key reused with different payload")
            return prior["workflow_id"]
        workflow_id = str(uuid.uuid4())
        db.execute("INSERT INTO workflows VALUES (?, ?, ?, ?, 'waiting')",
                   (workflow_id, tenant, customer, due_at))
        db.execute("INSERT INTO requests VALUES (?, ?, ?, ?)",
                   (tenant, key, fingerprint, workflow_id))
        return workflow_id


def cancel_from_event(db, source, event_id, tenant, customer, *, crash=False):
    """Validate event schema and source-to-tenant permissions before calling."""
    with transaction(db):
        inserted = db.execute(
            "INSERT INTO inbox VALUES (?, ?) ON CONFLICT DO NOTHING",
            (source, event_id),
        ).rowcount
        if not inserted:
            return False
        db.execute("UPDATE workflows SET state='cancelled' "
                   "WHERE tenant=? AND customer=? AND state='waiting'",
                   (tenant, customer))
        if crash:
            raise RuntimeError("simulated failure before commit")
    # A real AMQP adapter ACKs only after this return.
    return True


def schedule_due(db, now):
    """Atomic state + send intent. Eligibility is rechecked by the send worker."""
    with transaction(db):
        rows = db.execute(
            "SELECT id FROM workflows WHERE state='waiting' AND due_at<=?",
            (now,),
        ).fetchall()
        for row in rows:
            db.execute("UPDATE workflows SET state='ready' WHERE id=?", (row["id"],))
            db.execute("INSERT INTO outbox(id, workflow_id, type) VALUES (?, ?, ?)",
                       (str(uuid.uuid4()), row["id"], "notification.evaluate"))
    return len(rows)


def relay_once(db, publish, *, crash_after_publish=False):
    """Single-relay lab: publish must return only after broker confirmation."""
    rows = db.execute("SELECT * FROM outbox WHERE published=0 ORDER BY rowid").fetchall()
    for row in rows:
        publish(dict(row))
        if crash_after_publish:
            raise RuntimeError("simulated crash after broker confirm")
        db.execute("UPDATE outbox SET published=1 WHERE id=?", (row["id"],))
    return len(rows)
