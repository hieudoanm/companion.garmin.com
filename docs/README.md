# Garmin Companion — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and the numbered
> documents disagree on implementation detail, the numbered documents govern.

## Normative documents

| #   | Document                                                 | Governs                                            |
| --- | -------------------------------------------------------- | -------------------------------------------------- |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                           |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements             |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                             |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                |
| 04  | [`04-architecture.md`](04-architecture.md)               | App structure, build pipeline, CI                  |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Manifest/resources/data model per app              |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Monkey C API usage, Build/CI contract              |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Watchface design system (240×240 MIP)              |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy         |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, simulator checks, acceptance criteria |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                               |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages                         |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback         |

---

## 1. Product vision

Sixteen Connect IQ watchface apps for the **Garmin Forerunner 55**
(`fr55`, 240×240 MIP), written in Monkey C — one self-contained app per
design — plus a static landing/docs site on GitHub Pages.

## 2. Target users

| Persona    | Primary need                     | Desired outcome                |
| ---------- | -------------------------------- | ------------------------------ |
| FR55 owner | A watchface matching their style | Sideloadable `.prg` per design |
| Developer  | Build/modify watchfaces          | Per-app Makefile + SDK docs    |

## 3. Scope and priorities

- **P0** — 16 buildable apps targeting `fr55`; CI PRG builds + release;
  landing site.
- **P1** — More designs, additional device targets (explicitly out of
  scope unless requested).

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Install a watchface

1. Download `hands.prg` (etc.) from the `latest` GitHub release.
2. Sideload via Garmin Express / `monkeydo`.

### Journey B — Build an app

1. `cd packages/apps/watches/<name> && make build DEVICE=fr55 SDK=… DEVELOPER_KEY=…`.

## 6. Application surface

| Surface                   | Purpose                                   |
| ------------------------- | ----------------------------------------- |
| `packages/apps/watches/*` | 16 self-contained Monkey C watchfaces     |
| `packages/landing`        | Next.js static site + docs → GitHub Pages |
| `assets/`                 | Design previews (`design/svg              | png`), branding, sync scripts |
| `ci/devices/`             | Vendored `fr55` device files for CI       |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md) .

## 8. Current implementation status

16 apps implemented; CI builds signed `.prg`s (throwaway CI key),
publishes rolling `latest` release, deploys landing to Pages; `monkey
check` lint gate in CI.

## 9. Non-functional requirements

See [`01-requirements.md`](01-requirements.md).

## 10. Design and UX

See [`07-ui-ux-design.md`](07-ui-ux-design.md).

## 11. Testing strategy

See [`09-testing-strategy.md`](09-testing-strategy.md).

## 12. Deployment

See [`11-deployment.md`](11-deployment.md) and [`12-operations.md`](12-operations.md).

## 13. Contributing

See [`CONTRIBUTING.md`](../CONTRIBUTING.md) and [`AGENTS.md`](../AGENTS.md).

## 14. License

See [LICENSE](../LICENSE) (MIT).
