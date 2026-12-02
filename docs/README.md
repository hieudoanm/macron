# macron — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and the numbered
> documents disagree on implementation detail, the numbered documents govern.
> `docs/` holds only these spec documents — the deployed site lives in
> `packages/landing`.

## Normative documents

| #   | Document                                                 | Governs                                                      |
| --- | -------------------------------------------------------- | ------------------------------------------------------------ |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                     |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                       |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                       |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                          |
| 04  | [`04-architecture.md`](04-architecture.md)               | Package boundaries, pipeline stages, data flow               |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Data artifacts, frequency scores, graph JSON                 |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Makefile targets, WordsAPI contract, site routes             |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | Next.js graph viewers, markdown output                       |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                   |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                   |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                         |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages                                   |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback                   |

---

## 1. Product vision

"Markdown + Neuron": a pnpm + uv monorepo that turns the WordsAPI word list
into a linked markdown knowledge base (`packages/data`) plus an interactive
word-relationship graph site (`packages/landing`, Next.js static export)
published to GitHub Pages.

## 2. Target users

| Persona        | Primary need                        | Desired outcome                    |
| -------------- | ----------------------------------- | ---------------------------------- |
| Visitor        | Explore word relationships          | `/macron/2d/` + `/macron/3d/` graph |
| Researcher     | Word frequency/relationship data    | `packages/data/data/` + `markdown/` |
| Developer      | Reproduce or extend the pipeline    | `packages/data` stages + tests     |

## 3. Scope and priorities

- **P0** — Resumable `packages/data/pipeline/` stages 01–07 (words → tokens →
  frequency → results → md → meta → graph); `packages/landing` 2D/3D viewers.
- **P1** — Multi-language expansion (`data/<lang>/`, `markdown/<lang>/`).

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Browse the graph

1. Open `hieudoanm.github.io/macron/` → redirects to `/2d/`.
2. Explore the word graph; switch to the 3D view at `/3d/`.

### Journey B — Run the pipeline

1. `make words tokens frequency results md meta graph` in `packages/data`
   (or via the root `Makefile`) → regenerated `data/`, `markdown/`,
   `packages/landing/public/graph*.json`.
2. `pnpm --filter @macron/landing build` → static `out/` deployed to Pages.

## 6. Application surface

| Surface                    | Purpose                                          |
| -------------------------- | ------------------------------------------------ |
| `packages/data/pipeline/`  | Numbered stages 01–07 (resumable)                |
| `packages/data/scripts/`   | convert/stopwords/analysis/serve utilities       |
| `packages/data/libs/`      | `log.py` shared logging helper                   |
| `packages/data/data/eng/`  | Generated per-stage artifacts                    |
| `packages/data/markdown/`  | One `.md` per results word                       |
| `packages/data/tests/`     | pytest suite                                     |
| `packages/landing/`        | Next.js static-export site → Pages at `/macron`  |
| `assets/`                  | Branding SVG sources + png sync pipeline         |
| `docs/`                    | These spec documents                             |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md) and
[`architecture.md`](architecture.md).

## 8. Current implementation status

All seven pipeline stages implemented and resumable; `packages/landing`
serves the 2D (d3) and 3D (3d-force-graph) viewers; English (`eng`) dataset
generated; `graph*.json` written into `packages/landing/public/`.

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
