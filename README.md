# System Design

An English and Persian guide to software architecture and system design.

[Browse the site](https://ardavanshamroshan.github.io/system-design/) · [فارسی](docs/fa/index.md) · [Access details](ACCESS.md)

## Public lessons

| Start with a question | English | فارسی |
| --- | --- | --- |
| How does the cost of an algorithm grow? | [Algorithm analysis](docs/fundamentals/algorithm-analysis.md) | [تحلیل الگوریتم](docs/fa/fundamentals/algorithm-analysis.md) |
| Which operations belong in one transaction? | [Transactions and ACID](docs/database/transactions-acid.md) | [تراکنش‌ها](docs/fa/database/transactions-acid.md) |
| How should a service be organized? | [Architecture styles](docs/design/architecture-styles.md) | [سبک‌های معماری](docs/fa/design/architecture-styles.md) |
| When does a design pattern help? | [Design patterns](docs/design/design-patterns.md) | [الگوهای طراحی](docs/fa/design/design-patterns.md) |

For a worked example, read [Factory Method](docs/design/gof/creational/factory-method.md) or explore [single responsibility](docs/design/gof/solid/srp.md).

## Members’ material

The [service engineering handbook](docs/handbook/index.md) and [interview index](docs/interview/index.md) outline the full collection. The detailed service chapters, labs and complete interview answers require membership. [فهرست راهنما](docs/fa/handbook/index.md) · [فهرست مصاحبه](docs/fa/interview/index.md)

## Run the public site

```bash
npm ci
npm run dev
npm run build
```

## Deploy

Push to `main` deploys automatically through `.github/workflows/deploy.yml` to GitHub Pages at `/system-design/`. A local build is not evidence of a successful live deployment.
