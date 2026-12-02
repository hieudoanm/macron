# Operations — macron

## Run the pipeline

```bash
# from repo root (delegates to packages/data) or inside packages/data
make words tokens frequency convert results md meta graph
# or individually; every stage is resumable
make serve   # serves packages/landing/out on :8765 (LAN URLs + QR)
```

Requires `pnpm --filter @macron/landing build` before `make serve`
(serve.py serves the built `out/`). Python scripts also run directly,
e.g. `python3 pipeline/05-md.py --limit 10` (needs `.venv`/`uv sync` for
`nltk`/`segno`).

## Checks

```bash
# Python (packages/data)
uv run ruff check . && uv run ruff format --check . && uv run pytest

# Frontend (packages/landing)
pnpm --filter @macron/landing typecheck
pnpm --filter @macron/landing lint
pnpm --filter @macron/landing build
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
- Branding changes: edit `assets/branding/svg/*` → `svg-to-png.sh` →
  `sync-assets.sh`.
