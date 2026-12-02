# macron — Product Specification

Product strategy · Functional requirements · Architecture · Data model ·
Delivery roadmap

> This document is the product-strategy source. The normative implementation set
> is [`00`–`12`](#normative-documents). Where this document and the numbered
> documents disagree on implementation detail, the numbered documents govern.
> Note: `docs/` is also the deployed GitHub Pages graph site — the numbered
> `.md` files are served as raw documents alongside the HTML viewers.

## Normative documents

| #   | Document                                                 | Governs                                                      |
| --- | -------------------------------------------------------- | ------------------------------------------------------------ |
| 00  | [`00-overview.md`](00-overview.md)                       | Product vision and scope                                     |
| 01  | [`01-requirements.md`](01-requirements.md)               | Functional/non-functional requirements                       |
| 02  | [`02-features.md`](02-features.md)                       | User-visible behaviour                                       |
| 03  | [`03-user-stories.md`](03-user-stories.md)               | User goals and acceptance scenarios                          |
| 04  | [`04-architecture.md`](04-architecture.md)               | Pipeline stages, data flow, graph site                       |
| 05  | [`05-data-model.md`](05-data-model.md)                   | Data artifacts, frequency scores, graph JSON                 |
| 06  | [`06-api-specification.md`](06-api-specification.md)     | Makefile targets, WordsAPI contract, site pages              |
| 07  | [`07-ui-ux-design.md`](07-ui-ux-design.md)               | 2D/3D graph viewers, markdown output                         |
| 08  | [`08-tech-stack.md`](08-tech-stack.md)                   | Allowed technologies and dependency policy                   |
| 09  | [`09-testing-strategy.md`](09-testing-strategy.md)       | Test layers, fixtures, acceptance criteria                   |
| 10  | [`10-implementation-plan.md`](10-implementation-plan.md) | Phased delivery plan                                         |
| 11  | [`11-deployment.md`](11-deployment.md)                   | CI, releases, GitHub Pages                                   |
| 12  | [`12-operations.md`](12-operations.md)                   | Operations: monitoring, security, rollback                   |

---

## 1. Product vision

"Markdown + Neuron": a data pipeline that turns the WordsAPI word list
into a linked markdown knowledge base plus an interactive word-relationship
graph published to GitHub Pages — no build step, plain HTML/CSS/JS.

## 2. Target users

| Persona        | Primary need                        | Desired outcome                  |
| -------------- | ----------------------------------- | -------------------------------- |
| Visitor        | Explore word relationships          | 2D/3D graph + per-word markdown  |
| Researcher     | Word frequency/relationship data    | `data/` artifacts + `markdown/`  |

## 3. Scope and priorities

- **P0** — Resumable `pipeline/` stages 01–07 (words → tokens →
  frequency → results → md → meta → graph); `docs/` Pages site.
- **P1** — Multi-language expansion (`data/<lang>/`, `markdown/<lang>/`).

## 4. Functional requirements

See [`01-requirements.md`](01-requirements.md).

## 5. User journeys

### Journey A — Browse the graph

1. Open the Pages site → `index.html` redirects to `2d.html`.
2. Explore the word graph; click through to related words.

### Journey B — Run the pipeline

1. `make words tokens frequency results md meta graph` → regenerated
   `data/`, `markdown/`, `docs/graph*.json`.

## 6. Application surface

| Surface              | Purpose                                   |
| -------------------- | ----------------------------------------- |
| `pipeline/`          | Numbered stages 01–07 (resumable)         |
| `scripts/`           | convert/stopwords/analysis/serve utilities|
| `libs/log.py`        | Shared logging helper                     |
| `data/eng/`          | Generated per-stage artifacts             |
| `markdown/eng/`      | One `.md` per results word                |
| `docs/`              | Pages site + these spec docs              |
| `Makefile`           | Stage orchestration                       |

## 7. Technical architecture

See [`04-architecture.md`](04-architecture.md).

## 8. Current implementation status

All seven pipeline stages implemented and resumable; graph site deployed
to GitHub Pages; English (`eng`) dataset generated.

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

See [LICENSE](../LICENSE).
