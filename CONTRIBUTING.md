# Contributing to Macron

Thanks for helping build the word-graph pipeline. This guide covers
the dev workflow, conventions, and how to add new pipeline stages.

## Setup

```bash
cd packages/data && uv sync   # creates .venv from pyproject.toml
# .venv is auto-detected by packages/data/Makefile (PYTHON := .venv/bin/python)
```

Pipeline scripts are stdlib-only and also run with plain `python3`.
Only `packages/data/scripts/stopwords.py` (`nltk`) and `packages/data/scripts/serve.py` (`segno`)
need the venv.

## Pipeline stages

Stages live in `packages/data/pipeline/` with a numeric prefix that defines order:

| file                  | stage                                              |
| --------------------- | -------------------------------------------------- |
| `01-words.py`         | fetch word list from WordsAPI → `data/eng/words/`  |
| `02-tokens.py`        | filter to single-word tokens → `data/eng/tokens/`  |
| `03-frequency.py`     | per-word frequency → `data/eng/frequency/`         |
| `04-results.py`       | top-N words with API `results` → `data/eng/results/` |
| `05-md.py`            | render `markdown/eng/*.md` from results words      |
| `06-meta.py`          | markdown folder stats → `data/eng/stats/metadata.json` |
| `07-graph.py`         | link graph → `packages/landing/public/graph*.json` |

Utility scripts live in `packages/data/scripts/` (`convert.py`, `stopwords.py`,
`analysis.py`, `serve.py`) and are not part of the numbered chain.

## Adding a stage

1. Create `packages/data/pipeline/NN-name.py` with the next free number.
2. Hyphenated filenames aren't importable — load them via
   `importlib.util.spec_from_file_location` (see `04-results.py`).
3. Add a `.PHONY` target + recipe to `packages/data/Makefile`, wiring
   prerequisites (e.g. `md: results`).
4. Log through `packages/data/libs/log.py` (`get_logger(__name__)`), not `print`.

## Conventions

- **Resumable by default** — skip words/files/rows already produced so
  interrupted runs continue where they left off.
- **WordsAPI**: reuse `fetch_word`/`fetch_frequency` from `01-words.py`;
  always send the browser `User-Agent` header (requests 403 without it)
  and `urllib.parse.quote(word, safe="")` for URL encoding.
- **Markdown links** are inline `[word](word.md)` and must be validated
  against `data/eng/results/results.txt` — never emit links to words that won't
  have a file.
- **Frontend** (`packages/landing`, `@macron/landing`): Next.js 16
  static export. `/` redirects to `/2d`; the viewers are client
  components in `src/components/Graph2D.tsx` / `Graph3D.tsx` that load
  d3 / 3d-force-graph from CDN scripts (`src/lib/useScript.ts`) and
  fetch `graph.min.json` from `public/`. Static assets go through
  `src/lib/paths.ts` so `BASE_PATH=/macron` works on GitHub Pages.
- Keep scripts stdlib-only unless a dependency is truly needed (add it
  to `packages/data/pyproject.toml` and install into `.venv`).

## Testing

```bash
cd packages/data && uv run python pipeline/05-md.py --limit 10 --workers 4
pnpm --filter @macron/landing typecheck && pnpm --filter @macron/landing lint
make -C packages/data -n md meta graph   # dry-run the Makefile chain
```

## Pull requests

- Keep commits focused; one stage/feature per PR.
- Update `README.md` (pipeline list + usage) when adding targets.
- `packages/data/data/` outputs and `packages/data/markdown/` are generated artifacts — don't
  commit large regenerations unless intentional.
