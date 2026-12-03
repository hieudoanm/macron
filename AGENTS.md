# AGENTS.md — Macron

Guidance for AI agents working in this repository.

## Overview

Macron ("Markdown + Neuron") is a pnpm + uv monorepo: a data pipeline that
turns the WordsAPI word list into a linked markdown knowledge base, plus an
interactive word-relationship graph published via GitHub Pages from
`packages/landing`.

## Structure

| Path                | Contents                                                                                                                                                                    |
| ------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/data/`    | The pipeline: `pipeline/` stages `01`–`07`, `scripts/`, `libs/log.py`, `data/eng/` outputs, `markdown/eng/` pages, `tests/` — a `uv` project (`pyproject.toml`, `Makefile`) |
| `packages/landing/` | Next.js static-export site → GitHub Pages (`/macron`): molecule-based home page + `2d`/`3d` graph viewers under `(graph)/`, `public/` holds `graph*.json` + synced branding |
| `assets/`           | Branding pipeline: `branding/svg` sources → `svg-to-png.sh`/`sync-assets.sh` → `packages/landing/public/`                                                                   |
| `docs/`             | Product spec set (`00`–`12` + `README.md`)                                                                                                                                  |
| `Makefile`          | Root orchestrator — pipeline targets `cd` into `packages/data`                                                                                                              |
| `package.json`      | pnpm workspace root (`@macron/workspace`), husky + lint-staged                                                                                                              |

## Commands

```bash
# JS workspace (pnpm 12 + Node 26)
pnpm install
pnpm lint && pnpm typecheck && pnpm test && pnpm build   # turbo run <task>

# Pipeline (Python) — root Makefile cds into packages/data
make words                 # 01 -> packages/data/data/eng/words/
make tokens frequency md   # chain: tokens -> frequency -> convert -> results -> md
make -C packages/data serve # rebuild graph + serve site on :8765
make test                  # uv run pytest (in packages/data)
make lint                  # ruff check + format --check
make help                  # list all targets
```

Pipeline targets (run inside `packages/data`): `words`, `tokens`,
`frequency`, `frequency-reverse`, `frequency-letter LETTER=x`, `convert`,
`results`, `md`, `meta`, `graph`, `analysis`, `serve`.

- Python scripts also run directly, e.g.
  `cd packages/data && uv run python pipeline/05-md.py --limit 10`.
- Landing frontend: Next.js static export — `pnpm --filter @macron/landing
typecheck && pnpm --filter @macron/landing lint && pnpm --filter
@macron/landing build`. Tailwind v4 + DaisyUI (`macron-light`/`macron-dark`
  themes); shared molecules in `src/components/molecules/` are
  byte-identical across `hieudoanm/*/packages/landing` repos (only
  `ThemeToggle` theme names differ). Graph routes live in the `(graph)`
  route group with their own `graph.css` so they stay fullscreen without
  the site `Navbar`/`Footer`. Graph libs (d3, 3d-force-graph) load from
  CDN at runtime via `useScript` — never bundle them. `07-graph.py` writes
  `graph*.json` into `packages/landing/public/`.

## Conventions

- Scripts are mostly stdlib-only; deps (`nltk`, `segno`) live in
  `packages/data/pyproject.toml` and install into `packages/data/.venv` via
  `uv sync` (`make serve` prefers `.venv/bin/python` automatically).
- Every stage must be **resumable**: skip existing files/DB rows;
  use `INSERT OR REPLACE`/primary keys for caches.
- WordsAPI requests need the browser `User-Agent` header and
  `urllib.parse.quote(word, safe="")` encoding. Reuse `fetch_word` /
  `fetch_frequency` from `packages/data/pipeline/01-words.py` via
  `importlib` (filenames contain hyphens — not importable normally).
- Pipeline scripts insert `pipeline/` and `libs/` into `sys.path`
  before importing `log` — paths are relative to `packages/data`.
- Markdown generation links only words present in
  `packages/data/data/eng/results/results.txt`; punctuation inside
  definitions must be preserved by the tokenizer.
- Landing (`packages/landing`): `output: "export"` static site, no server
  features; `basePath`/`assetPrefix` are `/macron` in production — use
  `src/lib/paths.ts` (`BASE_PATH`, `GRAPH_MIN_URL`) for asset URLs.
  `index`/`/` redirects to `/2d`.
- Don't commit `packages/data/data/` artifacts or `packages/data/markdown/`
  output unless asked.
- JS conventions match sibling repos: pnpm + Turborepo, Prettier via
  lint-staged, Conventional Commits via commitlint.

## Gotchas

- WordsAPI returns metadata-only payloads (no `results`) for many
  frequent words — always check `payload.get("results")`.
- `packages/data/data/eng/frequency/frequency_5000.csv` etc. include NLTK
  stopwords; `packages/data/data/eng/stopwords/` holds the NLTK-derived
  list (`packages/data/scripts/stopwords.py`).
- The graph JSON is a top-N subgraph; the viewers fit it to the
  viewport behind a loading screen and cycle colors on an interval.
- `.github/workflows/ci.yaml` may still reference the pre-`packages/`
  layout — update it when touching CI.
- `packages/data/Makefile` is the per-package source of truth; the root
  `Makefile` mirrors its targets with `cd $(DATA)` recipes — keep both in
  sync when adding stages.

## Validation

`pnpm --filter @macron/landing typecheck`/`lint`/`build` for frontend
changes; pipeline stages must stay resumable (re-run skips existing
outputs). `pnpm install` hooks (husky) must keep working — `prepare` runs
`husky || true`.
