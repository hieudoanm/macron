# Operations — macron

## Run the pipeline

```bash
make words tokens frequency convert results md meta graph
# or individually; every stage is resumable
make serve   # local preview on :8765 (LAN URLs + QR)
```

Python scripts also run directly, e.g.
`python3 pipeline/05-md.py --limit 10` (needs `.venv` for `nltk`/`segno`).

## Checks

```bash
node --check docs/2d.js docs/3d.js
```

## WordsAPI rules

- Browser `User-Agent` required.
- `urllib.parse.quote(word, safe="")` for word paths.
- Check `payload.get("results")` — many frequent words return
  metadata-only payloads.
- Reuse `fetch_word`/`fetch_frequency` from `pipeline/01-words.py` via
  `importlib` (hyphenated filenames aren't importable).

## Conventions

- `libs/log.py` for logging; scripts insert `pipeline/` + `libs/` into
  `sys.path` before importing.
- Markdown links only words in `data/eng/results/results.txt`; preserve
  punctuation inside definitions.
- Don't commit `data/` artifacts or `markdown/` output unless asked.
- `docs/` frontend: no build step, CDN libs only, arrow functions only,
  `index.html` stays a redirect.
