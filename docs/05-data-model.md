# 05 — Data Model

All generated artifacts live under `packages/data/` (relative to repo
root). Language subdirectories (`data/<lang>/`, `markdown/<lang>/`)
allow future languages without restructuring.

- **`packages/data/data/eng/words/`** — `words.json`/`words.txt`: full
  WordsAPI list.
- **`packages/data/data/eng/tokens/`** — `tokens.json`/`tokens.txt`:
  single-word subset.
- **`packages/data/data/eng/frequency/`** — `frequency.sqlite` (query
  cache), `frequency.csv` (zipf desc), `frequency_{1000..20000}.csv`
  cutoffs.
- **`packages/data/data/eng/results/`** — `results.txt`/`results.json`:
  words whose WordsAPI payload contains dictionary `results`.
- **`packages/data/data/eng/stopwords/`** — NLTK-derived stopword list.
- **`packages/data/data/eng/stats/`** — analysis/meta outputs.
- **`packages/data/markdown/eng/<word>.md`** — per-word markdown; links
  restricted to words in `results.txt`.
- **`packages/landing/public/graph.json`** — pretty-printed
  `{"nodes": [{"id", "file"}], "links": [{"source", "target", "weight"}]}`.
- **`packages/landing/public/graph.min.json`** — minified
  `{"nodes": [[id, file], …], "links": [[src, dst, weight], …]}` consumed
  by the viewers.

## Cross-package contract

Stage `07-graph` is the only writer into `packages/landing/`; the landing
app treats `public/graph*.json` as read-only build input. Regenerate with
`make graph` after `markdown/` changes, then rebuild the site.
