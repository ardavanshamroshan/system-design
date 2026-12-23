---
layout: home
markdownStyles: false
intro:
  name: System Design
  text: One reminder, two deliveries
  tagline: Run a Python and SQLite lab to see how one crash leads to a second delivery. Then follow the design decisions behind the result.
  actions:
    - theme: brand
      text: Run the free lab
      link: /labs/notification
    - theme: alt
      text: GitHub
      link: https://github.com/ardavanshamroshan/system-design
groups:
- name: Reliability
  tab: Reliability
  count: 2
- name: Architecture and algorithms
  tab: Design
  count: 2
- name: Patterns and services
  tab: Patterns
  count: 2
shortcuts:
- - Retry lab
  - Send a reminder
  - /labs/notification
  - 1
- - Transactions
  - Explore ACID
  - /database/transactions-acid
  - 0
- - Patterns
  - Compare designs
  - /design/design-patterns
  - 2
- - Handbook
  - Trace a service
  - /handbook/
  - 5

lessons:
  - title: Notification lab
    details: Run nine tests for retries, cancellation and recovery after a crash.
    link: /labs/notification
  - title: Transactions
    details: Decide which writes must commit together.
    link: /database/transactions-acid
  - title: Architecture
    details: Choose service boundaries for an application.
    link: /design/architecture-styles
  - title: Algorithms
    details: Compare the work needed as inputs grow.
    link: /fundamentals/algorithm-analysis
  - title: Design patterns
    details: Check when a pattern reduces complexity.
    link: /design/design-patterns
  - title: Service handbook
    details: Trace a durable workflow across a service boundary.
    link: /handbook/
---
