# 06 — API Specification

`macron` has no owned API — the contract is the WordsAPI client surface,
the Makefile, and the graph JSON schema.

## WordsAPI (external)

- Word list endpoint → `packages/data/data/eng/words/`.
- `/words/{word}/frequency` → zipf scores (`03-frequency.py`).
- `/words/{word}` → dictionary `results` payloads (`04-results.py`,
  `05-md.py`).
- Rules: browser `User-Agent`; `urllib.parse.quote(word, safe="")`;
  check `payload.get("results")` — metadata-only payloads are common.

## Makefile targets

Root `Makefile` delegates to `packages/data/Makefile`:
`make words|tokens|frequency|frequency-reverse|convert|results|md|meta|
graph|analysis|serve|push|amend-push`. `frequency-letter LETTER=x` is
available inside `packages/data`.

## Landing routes (`packages/landing`)

- `/` → redirect to `/2d/`
- `/2d/` — d3 force-directed 2D graph (`Graph2D`)
- `/3d/` — 3d-force-graph viewer (`Graph3D`)
- `/graph.json`, `/graph.min.json` — graph data (public assets)
- `/logo.svg`, `/og.png`, `/favicon.ico` — branding synced from `assets/`

Production base path is `/macron` (`next.config.ts`); `BASE_PATH` in
`src/lib/paths.ts` keeps asset URLs correct in both modes.
