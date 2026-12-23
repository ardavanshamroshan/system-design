---
description: A practical knowledge base and operating handbook for service boundaries, identity, messaging, runtimes, and telemetry.
---
# Service engineering handbook

Build a notification service without tying the architecture to a particular programming language. The running example receives business events from Espo or another application, waits two days, checks current eligibility, and may send an SMS. The same ideas apply to billing, order fulfillment, webhooks, and background reports.

> Reading path: understand the boundary → implement a contract → exercise failures → record the operating decision.

## Concept review

The supplied design is a sound starting point. The following distinctions make its guarantees precise:

| Concept | Conclusion and qualification |
| --- | --- |
| API gateway | Stable routing and shared edge policy. Business authorization still belongs in the service. |
| Traefik | Implements the reverse-proxy boundary. Docker discovery does not provide campaign orchestration or a complete identity platform. |
| mTLS | Authenticates certificate holders at a particular TLS hop. Trust in a CA does not automatically authorize every tenant or operation. |
| JWT / JWKS | Tokens carry claims; a JWKS distributes keys. The issuer, token profile, and permission policy remain separate decisions. |
| REST / AMQP | Use HTTP for request/response contracts and AMQP for event distribution here. HTTP can accept asynchronous work, and AMQP can implement RPC. |
| Docker / Octane | Packaging and worker lifetime are different concerns. Warm workers do not make external providers faster. |
| RabbitMQ / Redis | Cross-service events and internal job execution can have separate owners. This fills the missing number 7 in the supplied outline. |
| Telemetry | Sentry and ClickStack help diagnose behavior. Durable business records determine delivery state. |

The protocol distinction is a design choice rather than a transport limitation: HTTP defines `202 Accepted`, and RabbitMQ documents a request/reply pattern. See [HTTP semantics](https://www.rfc-editor.org/rfc/rfc9110.html#name-202-accepted) and [RabbitMQ RPC](https://www.rabbitmq.com/tutorials/tutorial-six-python).

## Architecture map

A browser reaches the admin backend. The admin backend and calling sites use the internal API hostname with the appropriate credentials. Provider callbacks have a separate public boundary and signature verification. The notification database owns workflows, consent decisions, delivery attempts, and the inbox/outbox. RabbitMQ carries facts between applications; Redis may carry short-lived execution jobs within this service.

## Read and implement

Use these topics to review the design with your team.

| Chapter | Knowledge and procedure | Main example |
| --- | --- | --- |
| 1. API gateway | Routes, request budgets, BFF coordination, failure contracts | Concurrent Python/HTTPX aggregation |
| 2. Traefik on Docker | Discovery, router/service/middleware syntax, safe rollout | Compose and YAML |
| 3. Site-to-site mTLS | Trust, identity mapping, rotation, handshake diagnosis | OpenSSL, HTTPX, PHP |
| 4. JWT and JWKS | Issuers, claims, key rotation, permission enforcement | FastAPI/PyJWT and Laravel contracts |
| 5. REST and AMQP | Idempotent commands, event contracts, inbox/outbox | HTTP, JSON, Python/Pika |
| 6. Docker and application workers | Images, process roles, warm worker safety, deployment | FastAPI and Laravel Octane |
| 7. Durable workflows and jobs | Two-day timers, cancellation, Redis, reconciliation | SQL and a tested Python transaction lab |
| 8. Operational telemetry | JSON logs, Sentry, ClickStack, traces, incident response | Python, PHP/Monolog, OpenTelemetry |

Test each failure case before deploying an integration.

## Implementation order

1. Record tenant ownership, consent rules, callback semantics, and what “two days” means: 48 hours or local calendar days.
2. Specify identity provider, issuer, audience, client identities, permissions, and certificate owner.
3. Define API and event schemas, including idempotency scope and retention.
4. Implement transaction boundaries and failure exercises before connecting a real SMS provider.
5. Deploy separate HTTP, consumer, scheduler, relay, and job processes.
6. Add routing, mTLS, token verification, and callback verification. Test negative cases.
7. Establish SLOs, dashboards, restore procedures, and a staged rollout with a rollback release.

For a minimal first version, one service and one database can implement these boundaries. A separate microservice for every chapter is unnecessary.

## Knowledge management template

Use this record for each deployed capability. Store decisions alongside code; link secret **references**, never secret values.

```yaml
id: ADR-007
capability: notification-delivery
status: proposed # proposed | accepted | superseded
owner: notifications-team
review_trigger: provider-contract-or-identity-change
context: delivery may succeed even when the HTTP response is lost
decision: persist attempts and reconcile unknown outcomes
alternatives:
  - retry every timeout # rejected: possible duplicate SMS
invariants:
  - one stable provider idempotency key per logical send
verification:
  - lost-response exercise produces an unknown attempt
runbook: handbook/durable-jobs
rollback: pause dispatch; retain pending database records
evidence: link-to-test-run-and-staging-exercise
```

A useful runbook states the trigger, owner, preconditions, commands, expected results, stopping condition, and recovery steps. A successful deployment changes the record from “proposed” to “accepted” only after evidence exists.

## Practice and acceptance

From the repository root:

```bash
python3 -m unittest discover -s examples/notification-core -v
npm run build
```

The lab tests repeated writes, conflicting payloads, tenant isolation, inbox rollback, cancellation, due-time boundaries, restart, concurrent requests, broker failure, and a crash after publish. The site build checks document rendering and internal page links. Neither replaces integration tests against your actual identity provider, TLS boundary, queues, or provider sandbox.

Before a production launch, demonstrate that an untrusted certificate fails, an invalid token fails, a duplicate event is harmless, a paused workflow does not initiate a new send, a broker outage preserves intent, and an ambiguous provider response enters reconciliation.

## Related concepts

Continue with API gateway foundations, outbox, acknowledgment, dead-letter queues, sagas, resilience, and Compose profiles. The handbook supplies the implementation and operating context around those patterns.
