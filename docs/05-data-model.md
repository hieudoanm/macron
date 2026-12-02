# 05 — Data Model

- **`data/eng/words/`** — `words.json`/`words.txt`: full WordsAPI list.
- **`data/eng/tokens/`** — `tokens.json`/`tokens.txt`: single-word subset.
- **`data/eng/frequency/`** — `frequency.sqlite` (query cache),
  `frequency.csv` (zipf desc), `frequency_{1000..20000}.csv` cutoffs.
- **`data/eng/results/`** — `results.txt`/`results.json`: words whose
  WordsAPI payload contains dictionary `results`.
- **`data/eng/stopwords/`** — NLTK-derived stopword list.
- **`data/eng/stats/`** — analysis/meta outputs.
- **`markdown/eng/<word>.md`** — per-word markdown; links restricted to
  words in `results.txt`.
- **`docs/graph.json` / `graph.min.json`** — top-N word-relationship
  subgraph consumed by the 2D/3D viewers.
- Language subdirectories (`data/<lang>/`, `markdown/<lang>/`) allow
  future languages without restructuring.
