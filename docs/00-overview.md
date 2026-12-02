# 00 — Overview

Product vision and scope for `macron`.

- **What it is:** "Markdown + Neuron" — a resumable Python pipeline that
  turns the WordsAPI word list into (a) per-word markdown files with
  definitions/relations and (b) an interactive 2D/3D word-relationship
  graph, both published via GitHub Pages from `docs/`.
- **Why it exists:** turn a raw dictionary API dump into a navigable,
  frequency-ranked knowledge base of English words.
- **Surfaces:** `pipeline/01-07` stages, `data/eng/` artifacts,
  `markdown/eng/` output, `docs/` Pages site (`index.html` → `2d.html`,
  `3d.html`), `Makefile` orchestration.
- **Scope boundary:** English (`eng`) first; other languages slot in via
  language-code subdirectories. No web framework — the site is vanilla
  HTML/CSS/JS with CDN libs only.
