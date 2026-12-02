# 12 — Operations

See [`operations.md`](operations.md) for the runbook.

- **Resumability contract:** every stage skips existing files/DB rows;
  use `INSERT OR REPLACE`/primary keys for caches. Never break this.
- **WordsAPI quirks:** metadata-only payloads lack `results` — always
  `payload.get("results")`; requests need a browser `User-Agent` and
  quoted words.
- **Stopwords:** `frequency_*.csv` includes NLTK stopwords — the derived
  list lives in `data/eng/stopwords/` (`scripts/stopwords.py`).
- **Graph contract:** stage 07 writes `packages/landing/public/graph*.json`
  — the only cross-package output; keep its schema stable.
- **Branding:** edit `assets/branding/svg/*`, then run
  `assets/svg-to-png.sh` + `assets/sync-assets.sh`.
- **Graph size:** viewers consume a top-N subgraph; regenerate with
  `make graph` after `markdown/` changes.
