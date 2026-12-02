# Architecture — macron

See [`AGENTS.md`](../AGENTS.md) for the authoritative layout table.

## Stage map (`packages/data/pipeline/`)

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

All paths are relative to `packages/data/` unless noted; stage 07 writes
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
