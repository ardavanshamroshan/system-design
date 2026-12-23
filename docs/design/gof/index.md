# GoF & SOLID — hands-on catalog

> Software Design · Gang of Four patterns + SOLID · every lesson has **Laravel** and **FastAPI** samples in tabs

This hub is the deep-dive companion to [Design Patterns overview](/design/design-patterns) and [Design Principles](/design/principles). Each page uses a concrete domain (orders, payments, notifications, documents) so you can copy structure into production code without cargo-culting inheritance.

::: tip
Read the **smell** first, then the pattern. Use the **Laravel / FastAPI** tabs on each sample — same step, two stacks.
:::

## SOLID

| Lesson | One-liner | Stack |
| --- | --- | --- |
| [Single Responsibility (SRP)](/design/gof/solid/srp) | One reason to change per class | Laravel · FastAPI |
| Open/Closed (OCP) | Extend via new types, not edits | Laravel · FastAPI |
| Liskov Substitution (LSP) | Subtypes must honor contracts | Laravel · FastAPI |
| Interface Segregation (ISP) | Small interfaces per consumer | Laravel · FastAPI |
| Dependency Inversion (DIP) | Depend on abstractions | Laravel · FastAPI |

## Creational

| Lesson | One-liner | Stack |
| --- | --- | --- |
| [Factory Method](/design/gof/creational/factory-method) | Subclass chooses concrete product | Laravel · FastAPI |
| Abstract Factory | Families of related products | Laravel · FastAPI |
| Builder | Step-by-step complex construction | Laravel · FastAPI |
| Prototype | Clone instead of reconstruct | Laravel · FastAPI |
| Singleton | One shared instance (use sparingly) | Laravel · FastAPI |

## Structural

| Lesson | One-liner | Stack |
| --- | --- | --- |
| Adapter | Make foreign API fit your port | Laravel · FastAPI |
| Bridge | Split abstraction from implementation | Laravel · FastAPI |
| Composite | Tree part-whole hierarchy | Laravel · FastAPI |
| Decorator | Stack behavior on same interface | Laravel · FastAPI |
| Facade | One door on a messy subsystem | Laravel · FastAPI |
| Flyweight | Share intrinsic state | Laravel · FastAPI |
| Proxy | Surrogate with access control | Laravel · FastAPI |

## Behavioral

| Lesson | One-liner | Stack |
| --- | --- | --- |
| Chain of Responsibility | Linked handlers | Laravel · FastAPI |
| Command | Request as object | Laravel · FastAPI |
| Iterator | Traverse without exposing structure | Laravel · FastAPI |
| Mediator | Central coordinator | Laravel · FastAPI |
| Memento | Snapshot and restore | Laravel · FastAPI |
| Observer | Publish/subscribe in-process | Laravel · FastAPI |
| State | Behavior follows state object | Laravel · FastAPI |
| Strategy | Pluggable algorithm | Laravel · FastAPI |
| Template Method | Fixed skeleton, variant steps | Laravel · FastAPI |
| Visitor | External operations on a structure | Laravel · FastAPI |

::: warning
Patterns are vocabulary, not trophies. Prefer framework primitives (Pipeline, Events, `Depends`, container bindings) when they already express the same structure.
:::
