# Notification transaction lab

Run from the repository root with Python 3.10 or later; only the standard library is required:

```bash
python3 -m unittest discover -s examples/notification-core -v
```

The lab demonstrates tenant-scoped request idempotency, transactional inbox handling, durable UTC deadlines, atomic state/outbox writes, and duplicate publication after a crash. Tests deliberately exercise failure boundaries, concurrency, cancellation, and restart.

SQLite serializes writers with `BEGIN IMMEDIATE`. A production PostgreSQL implementation needs bounded batches, row-level claims, leases, migrations, retention, and observability. The relay intentionally has one worker. These tests do not establish production readiness or test RabbitMQ, Redis, TLS, JWT, Laravel, or an SMS provider.

`tenant` and event `source` are trusted adapter inputs, not arbitrary JSON fields. Validate identity, permissions, schema, event age, and source ownership before calling the core. A due workflow creates an evaluation intent; it does not authorize an SMS. Recheck current consent, pause status, eligibility, and provider limits at the sending boundary. Unknown provider outcomes require reconciliation.

Read the bilingual [service handbook](../../docs/handbook/index.md) for integration contracts, procedures, and operational exercises.
