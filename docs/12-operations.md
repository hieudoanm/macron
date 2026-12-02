# 12 — Operations

- **Resumability contract:** every stage skips existing files/DB rows;
  use `INSERT OR REPLACE`/primary keys for caches. Never break this.
- **WordsAPI quirks:** metadata-only payloads lack `results` — always
  `payload.get("results")`; requests need a browser `User-Agent` and
  quoted words.
- **Stopwords:** `frequency_*.csv` includes NLTK stopwords — the derived
  list lives in `data/eng/stopwords/` (`scripts/stopwords.py`).
- **Frontend:** no build step; CDN libs only; arrow functions only;
  `index.html` must remain a redirect.
- **Graph size:** viewers consume a top-N subgraph; regenerate with
  `make graph` after `markdown/` changes.
