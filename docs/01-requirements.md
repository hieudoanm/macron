# 01 — Requirements

## Functional requirements

- **FR-1** Fetch the full WordsAPI word list (~325k) → `data/eng/words/`.
- **FR-2** Filter to single-word tokens (~212k) → `data/eng/tokens/`.
- **FR-3** Query `/words/{word}/frequency` per token → sqlite + CSV sorted
  by zipf desc → `data/eng/frequency/`.
- **FR-4** `scripts/convert.py` keeps frequency-bearing words + top-N
  cutoffs (`frequency_1000.csv` … `frequency_20000.csv`).
- **FR-5** Query results words → `data/eng/results/` (first 1000 of
  `frequency_5000.csv` whose payload has `results`).
- **FR-6** Render one markdown file per results word → `markdown/eng/`.
- **FR-7** Build the link graph → `docs/graph.json` + `graph.min.json`;
  2D (d3) and 3D (3d-force-graph) viewers.
- **FR-8** Every stage resumable: skip existing files/DB rows.

## Non-functional requirements

- **NFR-1** Stdlib-only scripts; `nltk`/`segno` via `.venv`/`pyproject.toml`.
- **NFR-2** WordsAPI calls need a browser `User-Agent` and
  `urllib.parse.quote(word, safe="")`.
- **NFR-3** Frontend: `node --check docs/2d.js docs/3d.js` clean; arrow
  functions only; no build step.
- **NFR-4** Don't commit `data/` artifacts or `markdown/` output unless
  asked.
