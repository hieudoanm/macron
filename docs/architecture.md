# Architecture — macron

See [`AGENTS.md`](../AGENTS.md) for the authoritative layout table.

## Stage map

| Stage | Script                  | Output                                  |
| ----- | ----------------------- | --------------------------------------- |
| 01    | `pipeline/01-words.py`  | `data/eng/words/` (full word list)      |
| 02    | `pipeline/02-tokens.py` | `data/eng/tokens/` (single words)       |
| 03    | `pipeline/03-frequency.py` | `data/eng/frequency/` (sqlite+CSV)  |
| —     | `scripts/convert.py`    | `frequency_{N}.csv` top-N cutoffs       |
| 04    | `pipeline/04-results.py`| `data/eng/results/` (words w/ results)  |
| 05    | `pipeline/05-md.py`     | `markdown/eng/*.md`                     |
| 06    | `pipeline/06-meta.py`   | `data/eng/stats/`                       |
| 07    | `pipeline/07-graph.py`  | `docs/graph.json` + `graph.min.json`    |

## Key decisions

- **Resumable stages:** every stage skips existing outputs — the pipeline
  is safe to interrupt and re-run.
- **sqlite cache:** `frequency.sqlite` avoids re-querying WordsAPI.
- **Results gating:** markdown links only words present in
  `results.txt`, keeping the KB internally consistent.
- **Vanilla Pages site:** `docs/` is deployed as-is (`.nojekyll`); the
  numbered spec `.md` files coexist with the HTML viewers.
- **Language subdirs:** `data/<lang>/` + `markdown/<lang>/` future-proof
  multi-language expansion.
