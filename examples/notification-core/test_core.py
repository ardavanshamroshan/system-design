import tempfile
import unittest
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

from core import connect, create_workflow, cancel_from_event, schedule_due, relay_once


class TransactionTests(unittest.TestCase):
    def setUp(self):
        self.db = connect()

    def tearDown(self):
        self.db.close()

    def create(self, tenant="espo", key="request-1", due=200):
        return create_workflow(self.db, tenant, key, "customer-1", due)

    def test_repeated_request_returns_same_id(self):
        self.assertEqual(self.create(), self.create())
        self.assertEqual(self.db.execute("SELECT count(*) FROM workflows").fetchone()[0], 1)

    def test_changed_payload_conflicts(self):
        self.create()
        with self.assertRaises(ValueError):
            self.create(due=201)

    def test_keys_are_tenant_scoped(self):
        self.assertNotEqual(self.create(), self.create(tenant="shop"))

    def test_inbox_rollback_allows_redelivery(self):
        self.create()
        with self.assertRaises(RuntimeError):
            cancel_from_event(self.db, "espo", "event-1", "espo", "customer-1", crash=True)
        self.assertEqual(self.db.execute("SELECT state FROM workflows").fetchone()[0], "waiting")
        self.assertTrue(cancel_from_event(self.db, "espo", "event-1", "espo", "customer-1"))
        self.assertFalse(cancel_from_event(self.db, "espo", "event-1", "espo", "customer-1"))
        self.assertEqual(schedule_due(self.db, 200), 0)

    def test_tenant_cancellation_is_isolated(self):
        self.create()
        self.create(tenant="shop")
        cancel_from_event(self.db, "espo", "event-1", "espo", "customer-1")
        self.assertEqual(schedule_due(self.db, 200), 1)

    def test_due_boundary_and_repeated_scheduler(self):
        self.create()
        self.assertEqual(schedule_due(self.db, 199), 0)
        self.assertEqual(schedule_due(self.db, 200), 1)
        self.assertEqual(schedule_due(self.db, 201), 0)
        self.assertEqual(self.db.execute("SELECT count(*) FROM outbox").fetchone()[0], 1)

    def test_crash_after_confirm_republishes_same_event_id(self):
        self.create()
        schedule_due(self.db, 200)
        deliveries = []
        with self.assertRaises(RuntimeError):
            relay_once(self.db, deliveries.append, crash_after_publish=True)
        relay_once(self.db, deliveries.append)
        self.assertEqual(len(deliveries), 2)
        self.assertEqual(deliveries[0]["id"], deliveries[1]["id"])
        self.assertEqual(relay_once(self.db, deliveries.append), 0)

    def test_broker_failure_keeps_pending_intent(self):
        self.create()
        schedule_due(self.db, 200)
        def unavailable(_):
            raise ConnectionError("broker unavailable")
        with self.assertRaises(ConnectionError):
            relay_once(self.db, unavailable)
        self.assertEqual(self.db.execute("SELECT published FROM outbox").fetchone()[0], 0)

    def test_concurrent_requests_and_restart(self):
        with tempfile.TemporaryDirectory() as directory:
            path = str(Path(directory) / "lab.sqlite")
            connect(path).close()
            def write(_):
                db = connect(path)
                try:
                    return create_workflow(db, "espo", "same-key", "customer-1", 200)
                finally:
                    db.close()
            with ThreadPoolExecutor(max_workers=4) as pool:
                ids = list(pool.map(write, range(8)))
            self.assertEqual(len(set(ids)), 1)
            restarted = connect(path)
            self.assertEqual(schedule_due(restarted, 201), 1)
            restarted.close()


if __name__ == "__main__":
    unittest.main()
