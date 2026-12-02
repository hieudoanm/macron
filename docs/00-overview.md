# 00 — Overview

Product vision and scope for `macron`.

- **What it is:** "Markdown + Neuron" — a resumable Python pipeline that
  turns the WordsAPI word list into (a) per-word markdown files with
  definitions/relations and (b) an interactive 2D/3D word-relationship
  graph, published via a Next.js static-export site on GitHub Pages.
- **Why it exists:** turn a raw dictionary API dump into a navigable,
  frequency-ranked knowledge base of English words.
- **Surfaces:** `packages/data` (`macron-data` uv project: `pipeline/`
  stages 01–07, `scripts/`, `libs/`, `data/eng/` artifacts,
  `markdown/eng/` output, `tests/`), `packages/landing`
  (`@macron/landing` Next.js app: `/` redirect, `/2d`, `/3d`), root
  `Makefile` orchestration, `assets/` branding pipeline.
- **Scope boundary:** English (`eng`) first; other languages slot in via
  language-code subdirectories. Graph libraries load from CDN at runtime —
  no bundling step for d3/3d-force-graph.
