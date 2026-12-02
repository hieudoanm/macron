# 10 — Implementation Plan

Delivered phases:

1. **Data stages** — `01-words` through `03-frequency` with sqlite cache
   (`packages/data`).
2. **Results + markdown** — `04-results`, `05-md`, top-N CSV cutoffs.
3. **Meta + graph** — `06-meta`, `07-graph` →
   `packages/landing/public/graph*.json`.
4. **Viewers** — Next.js `/2d` (d3) + `/3d` (3d-force-graph), `/` redirect
   (`packages/landing`).
5. **Monorepo + ops** — pnpm/turbo root, husky+commitlint, `assets/`
   branding pipeline, `analysis`/`serve`, spec docs.

Future candidates: additional languages (`<lang>` subdirs already
supported), richer word relations, search in viewers.
