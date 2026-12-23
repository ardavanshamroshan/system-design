# One reminder, two deliveries

A customer schedules a reminder for 10:00. The worker publishes the event at 10:00, receives confirmation and stops before it records success. A replacement worker starts. How many messages will the broker see?

[Open the lab files](https://github.com/ardavanshamroshan/system-design/tree/main/examples/notification-core) · [<bdi lang="fa" dir="rtl">فارسی</bdi>](/fa/labs/notification)

## Run the experiment

Use Python 3.10 or later. SQLite and the test runner are part of the standard library. The exercise simulates delivery and never contacts a broker or an SMS provider.

```bash
git clone https://github.com/ardavanshamroshan/system-design.git
cd system-design
python3 -m unittest discover -s examples/notification-core -v
```

Look for nine passing tests. Start with `test_crash_after_confirm_republishes_same_event_id` in [test_core.py](https://github.com/ardavanshamroshan/system-design/blob/main/examples/notification-core/test_core.py).

## Trace the failure

| Step | Durable state | Deliveries observed |
| --- | --- | --- |
| Schedule due work | One pending outbox entry | 0 |
| Publish and crash before recording success | Still pending | 1 |
| Retry and record success | Published | 2 with the same event ID |
| Poll again | Already published | 2 |

In [core.py](https://github.com/ardavanshamroshan/system-design/blob/main/examples/notification-core/core.py), `schedule_due` commits the workflow change and its outgoing event together. The relay can retry a pending event after a crash. A delivery can still repeat.

## Change one assumption

What if the relay marked the row as published **before** calling the broker? A crash in that gap could lose the message. Keep the delivery retryable and give the recipient a stable event ID. The cancellation handler illustrates an inbox. Its receipt and state change commit together, so a failed attempt can safely be retried.

A request key handles a different problem. Retrying the same request for the same tenant returns the same workflow. Reusing the key with a changed payload is rejected. Look at the first tests and then try the concurrent restart test.

## Limits of this model

The lab uses one relay and SQLite serializes writes. It does not show production broker behavior or guarantee a single external side effect. A real reminder must check current consent and handle uncertain provider responses.

Continue with [transaction boundaries](/database/transactions-acid), the [service handbook](/handbook/) or [the PostgreSQL labs](https://ardavanshamroshan.github.io/database-engineering-fundumentals/fundamentals/).
