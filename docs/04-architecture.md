# 04 — Architecture

See [`AGENTS.md`](../AGENTS.md) for the authoritative layout.

## Pipeline stages (`pipeline/`)

```
WordsAPI ──► 01-words ──► 02-tokens ──► 03-frequency ──► convert.py
   words       all words    single words   zipf scores      top-N CSVs
                                                        │
                              04-results ◄─────────────┘
                              (first 1000 w/ results)
                                   │
                          05-md ───┴──► markdown/eng/*.md
                          06-meta ────► stats
                          07-graph ───► docs/graph*.json
                                             │
                                    docs/2d.html + 3d.html (Pages)
```

- **`pipeline/01-words.py`** — fetches the word list; exposes
  `fetch_word`/`fetch_frequency` reused via `importlib` (hyphenated
  filenames aren't importable).
- **`libs/log.py`** — shared timestamped logging; every script inserts
  `pipeline/`+`libs/` into `sys.path` before importing it.
- **`Makefile`** — source of truth: `make words|tokens|frequency|
  results|md|meta|graph|analysis|serve`.
- **`docs/`** — vanilla Pages site (no build): `index.html` redirect,
  `2d.html`/`3d.html` viewers, `graph*.json`, CDN libs only.
