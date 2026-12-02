# 10 — Implementation Plan

Delivered phases:

1. **Data stages** — `01-words` through `03-frequency` with sqlite cache.
2. **Results + markdown** — `04-results`, `05-md`, top-N CSV cutoffs.
3. **Meta + graph** — `06-meta`, `07-graph` → `docs/graph*.json`.
4. **Viewers** — `2d.html` (d3), `3d.html` (3d-force-graph), redirect.
5. **Ops** — `analysis`, `serve` (LAN URLs + QR), stopwords, docs.

Future candidates: additional languages (`<lang>` subdirs already
supported), richer word relations, search in viewers.
