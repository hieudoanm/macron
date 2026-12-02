# 09 — Testing Strategy

- **Python unit tests** — `packages/data/tests/test_pipeline.py` via
  `pytest` (uv dev group).
- **Python lint/format** — `ruff check` + `ruff format --check` on
  `pipeline scripts libs tests`.
- **Frontend checks** — `pnpm --filter @macron/landing typecheck`,
  `eslint`, `prettier --check`, `next build` (static export must produce
  `out/`).
- **Resumability** — re-running any `make <stage>` must skip existing
  outputs (primary correctness invariant).
- **Data sanity** — spot-check `frequency.csv` zipf ordering, `results.*`
  membership against `frequency_5000.csv`, markdown link targets ⊆
  `results.txt`.
- **Acceptance:** all stages run end-to-end; `graph*.json` regenerates;
  `/2d` and `/3d` load.
