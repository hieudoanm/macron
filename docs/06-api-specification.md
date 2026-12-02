# 06 — API Specification

`macron` has no owned API — the contract is the WordsAPI client surface,
the Makefile, and the graph JSON schema.

## WordsAPI (external)

- Word list endpoint → `data/eng/words/`.
- `/words/{word}/frequency` → zipf scores (`03-frequency.py`).
- `/words/{word}` → dictionary `results` payloads (`04-results.py`,
  `05-md.py`).
- Rules: browser `User-Agent`; `urllib.parse.quote(word, safe="")`;
  check `payload.get("results")` — metadata-only payloads are common.

## Makefile targets

`make words|tokens|frequency|frequency-reverse|frequency-letter
LETTER=x|convert|results|md|meta|graph|analysis|serve`.

## Graph site pages

- `/` → redirect to `2d.html`
- `/2d.html` — d3 force-directed 2D graph
- `/3d.html` — 3d-force-graph viewer
- `/graph.json`, `/graph.min.json` — graph data
