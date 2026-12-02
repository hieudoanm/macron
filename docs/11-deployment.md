# 11 — Deployment

- **Site:** `packages/landing` builds to a static export
  (`packages/landing/out`), deployed to GitHub Pages at `/macron`
  (`basePath`/`assetPrefix` in `next.config.ts`). Regenerate `graph*.json`
  via `make graph` before rebuilding when `markdown/` changes.
- **CI:** `.github/workflows/ci.yaml` — Python job (compileall, ruff,
  pytest) and frontend job; the Pages deploy step publishes `out/`.
- **Data/markdown:** generated locally under `packages/data/`; committed
  selectively per convention (don't commit `data/` artifacts or
  `markdown/` unless asked).
- **Local preview:** `make serve` (in `packages/data` or root) → `:8765`
  serving `packages/landing/out` with LAN URLs + QR.
