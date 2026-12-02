# 04 — Architecture

See [`AGENTS.md`](../AGENTS.md) for the authoritative layout and
[`architecture.md`](architecture.md) for the stage map.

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
