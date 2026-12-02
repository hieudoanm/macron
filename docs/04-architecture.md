# 04 — Architecture

See [`AGENTS.md`](../AGENTS.md) for the authoritative layout.

## Package boundaries

```
macron/
├── packages/
│   ├── data/       # macron-data — uv Python project (pipeline + KB)
│   └── landing/    # @macron/landing — Next.js 16 static export → Pages
├── assets/         # branding SVG sources → png sync → landing/public/
├── docs/           # this spec set (not deployed)
└── Makefile        # root orchestrator → delegates to packages/data
```

- **`packages/data`** owns everything upstream of the graph JSON: WordsAPI
  fetch, frequency sqlite/CSV, results gating, markdown KB, graph build.
  It writes its only cross-package output to
  `packages/landing/public/graph{,.min}.json`.
- **`packages/landing`** owns everything downstream: Next.js routes
  (`/` → `/2d/`, `/2d`, `/3d`), React graph components that load d3 /
  3d-force-graph from CDN at runtime, and `public/` static assets
  (graph JSON, branding synced from `assets/`).
- **`assets/`** owns branding sources; `sync-assets.sh` copies/renders into
  `packages/landing/public/`.

## Pipeline stages (`packages/data/pipeline/`)

```
WordsAPI ──► 01-words ──► 02-tokens ──► 03-frequency ──► convert.py
   words       all words    single words   zipf scores      top-N CSVs
                                                        │
                              04-results ◄─────────────┘
                              (first 1000 w/ results)
                                   │
                          05-md ───┴──► markdown/eng/*.md
                          06-meta ────► stats
                          07-graph ───► ../landing/public/graph*.json
                                             │
                                 packages/landing: /2d + /3d (Pages)
```

- **`pipeline/01-words.py`** — fetches the word list; exposes
  `fetch_word`/`fetch_frequency` reused via `importlib` (hyphenated
  filenames aren't importable).
- **`libs/log.py`** — shared timestamped logging; every script inserts
  `pipeline/`+`libs/` into `sys.path` before importing it.
- **`packages/data/Makefile` + root `Makefile`** — source of truth:
  `make words|tokens|frequency|results|md|meta|graph|analysis|serve`.

## Stage map

| Stage | Script                     | Output                                             |
| ----- | -------------------------- | -------------------------------------------------- |
| 01    | `pipeline/01-words.py`     | `data/eng/words/` (full word list)                 |
| 02    | `pipeline/02-tokens.py`    | `data/eng/tokens/` (single words)                  |
| 03    | `pipeline/03-frequency.py` | `data/eng/frequency/` (sqlite+CSV)                 |
| —     | `scripts/convert.py`       | `frequency_{N}.csv` top-N cutoffs                  |
| 04    | `pipeline/04-results.py`   | `data/eng/results/` (words w/ results)             |
| 05    | `pipeline/05-md.py`        | `markdown/eng/*.md`                                |
| 06    | `pipeline/06-meta.py`      | `data/eng/stats/`                                  |
| 07    | `pipeline/07-graph.py`     | `packages/landing/public/graph.json` + `graph.min.json` |

All pipeline paths are relative to `packages/data/`; stage 07 writes
across the package boundary into `packages/landing/public/` — that JSON
pair is the only contract between the two packages.

## Landing site (`packages/landing/`)

- Next.js 16 App Router, `output: "export"`, `basePath`/`assetPrefix`
  `/macron` in production.
- `/` redirects to `/2d/`; `/2d` renders `Graph2D` (d3 force layout),
  `/3d` renders `Graph3D` (3d-force-graph). Both fetch
  `graph.min.json` and load their library from jsDelivr at runtime via
  `useScript`.
- `src/lib/paths.ts` centralises `BASE_PATH` + `GRAPH_MIN_URL`.
- `public/` holds `graph*.json` (generated), `favicon.*`, `logo.svg`,
  `og.png` (synced from `assets/` via `assets/sync-assets.sh`).

## Key decisions

- **Resumable stages:** every stage skips existing outputs — the pipeline
  is safe to interrupt and re-run.
- **sqlite cache:** `frequency.sqlite` avoids re-querying WordsAPI.
- **Results gating:** markdown links only words present in
  `results.txt`, keeping the KB internally consistent.
- **CDN graph libs:** d3 and 3d-force-graph are loaded at runtime, not
  bundled — keeps the static export small and the viewers framework-free.
- **Language subdirs:** `data/<lang>/` + `markdown/<lang>/` future-proof
  multi-language expansion.
