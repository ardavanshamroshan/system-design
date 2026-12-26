<div align="center">
  <img src=".github/readme/banner.png" alt="System Design" width="100%">
</div>

# System Design

I use small experiments to connect architecture decisions to the behavior users see. In the notification lab, the order of two operations determines whether a retry can deliver a message twice. The course also covers service boundaries, data consistency, algorithms and patterns.

My thanks to <bdi dir="rtl" lang="fa">مرتضی نگهی</bdi> for preparing a large part of the System Design material.

[Browse the site](https://ardavanshamroshan.github.io/system-design/) · [فارسی](https://ardavanshamroshan.github.io/system-design/fa/) · [معرفی فارسی](README.fa.md)

## What happens after a worker crashes?

[Run the notification lab](docs/labs/notification.md) · [راهنمای فارسی](docs/fa/labs/notification.md) · [Read the code](examples/notification-core/)

Publish a reminder, stop before recording success and watch the same event ID appear twice. Nine Python and SQLite tests cover retries, failure recovery, tenant boundaries and concurrency. Use Python 3.10 or later from the repository root.

```bash
python3 -m unittest discover -s examples/notification-core -v
```

## Try an algorithm experiment

How many pairs must a system check if every service talks directly to every other service? Save this as `pairs.py` and run `python3 pairs.py`.

```python
from itertools import combinations

for services in (5, 10, 20):
    pairs = sum(1 for _ in combinations(range(services), 2))
    print(services, pairs)
```

| Services | Unique pairs |
| ---: | ---: |
| 5 | 10 |
| 10 | 45 |
| 20 | 190 |

Each pair is counted once, regardless of direction. Listing every pair takes quadratic time. If you only need the count, use `n * (n - 1) // 2`. A change in the required output changes the work the system has to do.

Read [Big O](https://ardavanshamroshan.github.io/system-design/fundamentals/big-o) or [نسخهٔ فارسی](https://ardavanshamroshan.github.io/system-design/fa/fundamentals/big-o). Then compare a real application’s [checkout retry tests](https://github.com/ardavanshamroshan/isib-store/blob/main/tests/Feature/Checkout/IdempotencyTest.php) with the transaction lesson below.

## Public lessons

| Start with a question | English | فارسی |
| --- | --- | --- |
| How does the cost of an algorithm grow? | [Algorithm analysis](docs/fundamentals/algorithm-analysis.md) | [تحلیل الگوریتم](docs/fa/fundamentals/algorithm-analysis.md) |
| Which operations belong in one transaction? | [Transactions and ACID](docs/database/transactions-acid.md) | [تراکنش‌ها](docs/fa/database/transactions-acid.md) |
| How should a service be organized? | [Architecture styles](docs/design/architecture-styles.md) | [سبک‌های معماری](docs/fa/design/architecture-styles.md) |
| When does a design pattern help? | [Design patterns](docs/design/design-patterns.md) | [الگوهای طراحی](docs/fa/design/design-patterns.md) |

For a worked example, read [Factory Method](docs/design/gof/creational/factory-method.md) or explore [single responsibility](docs/design/gof/solid/srp.md).

## Further practice

The [service engineering handbook](docs/handbook/index.md) and [interview index](docs/interview/index.md) connect the free notification lab to service design and interview practice. [فهرست راهنما](docs/fa/handbook/index.md) · [فهرست مصاحبه](docs/fa/interview/index.md)

## Run the public site

```bash
npm ci
npm run dev
# Stop the server before building.
npm run build
```

## Deploy

Push to `main` deploys automatically through `.github/workflows/deploy.yml` to GitHub Pages at `/system-design/`.
