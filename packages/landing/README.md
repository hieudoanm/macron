# @macron/landing

Static site for [macron](https://hieudoanm.github.io/macron/) — the interactive
word-relationship graph built by the `packages/data` pipeline (WordsAPI →
markdown knowledge base → `graph*.json`).

Next.js 16 App Router, static export (`output: "export"`), Tailwind CSS v4 +
DaisyUI 5, deployed to GitHub Pages under `/macron/`.

## Commands

```bash
pnpm install
pnpm dev        # dev server on :3000
pnpm build      # static export → out/
pnpm lint
pnpm typecheck
```

## Routes

- `/` — redirects to `/2d/`
- `/2d/` — 2D force graph (d3, SVG)
- `/3d/` — 3D force graph (3d-force-graph / three.js)

The graph data lives in `public/graph.json` / `public/graph.min.json`, written
by `packages/data/pipeline/07-graph.py` — never edit by hand.

## Conventions

- Keep `output: "export"` — static HTML only, no server features.
- `basePath`/`assetPrefix` are `/macron` in production; raw asset URLs must go
  through `src/lib/paths.ts`.
- Theme `macron`/`macron-dark` via `data-theme`; init script in `layout.tsx`
  must stay in sync with the toggle's storage key.
- Graph viewers are client components loading d3 / 3d-force-graph from CDN via
  `src/lib/useScript.ts` — keep CDN fallbacks intact.
