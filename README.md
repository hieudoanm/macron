# Macron = Markdown + Neuron

[![CI](https://github.com/hieudoanm/macron/actions/workflows/ci.yaml/badge.svg)](https://github.com/hieudoanm/macron/actions/workflows/ci.yaml) [![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Topics: `python`, `data-pipeline`, `knowledge-graph`, `wordsapi`, `markdown`, `visualization`

Generate a markdown knowledge base of English words from the
[WordsAPI](https://www.wordsapi.com/), link them together, and visualize the
result as an interactive graph published to GitHub Pages from
`packages/landing`.

## Table of Contents

- [Pipeline](#pipeline)
- [Usage](#usage)
- [Frequency metrics](#frequency-metrics)
- [Output format](#output-format)
- [Deploy](#deploy)
- [Notes](#notes)
- [Contributing](#contributing)

## Pipeline

```txt
WordsAPI ──► packages/data/data/eng/words/ ──► tokens/ ──► frequency/ ──► results/ ──► packages/data/markdown/eng/*.md ──► packages/landing/
 (words)       (all words)                     (single words) (zipf scores) (with results)    (one file/word)              (graph site)
```

`packages/data/data/` and `packages/data/markdown/` are grouped by language
(`eng`) to allow future expansions into other languages. The repo is a pnpm
workspace (`packages/*`) plus a `uv` Python project in `packages/data/`;
the root `Makefile` mirrors the pipeline targets with `cd packages/data`
recipes.

1. **`packages/data/pipeline/01-words.py`** fetches the full word list (~325k entries)
   and writes `data/eng/words/words.json` / `data/eng/words/words.txt`.
2. **`packages/data/pipeline/02-tokens.py`** filters that list down to single-word
   tokens (~212k) → `data/eng/tokens/tokens.json` /
   `data/eng/tokens/tokens.txt`.
3. **`packages/data/pipeline/03-frequency.py`** queries `/words/{word}/frequency` for
   every token → `data/eng/frequency/frequency.sqlite`, then exports
   `data/eng/frequency/frequency.csv` (sorted by zipf descending).
4. **`packages/data/scripts/convert.py`** rewrites `frequency.csv` keeping only
   frequency-bearing words, plus top-N cutoffs
   (`frequency_1000.csv` … `frequency_20000.csv`).
5. **`packages/data/pipeline/04-results.py`** queries each word in
   `frequency_5000.csv` and keeps the first 1000 whose API response
   contains dictionary `results` → `data/eng/results/results.txt` /
   `results.json`.
6. **`packages/data/pipeline/05-md.py`** queries each results word and renders one
   markdown file per word into `markdown/eng/`. Definitions and relation
   fields (synonyms, typeOf, partOf, entails, ...) are emitted as
   `[word](word.md)` links, validated against
   `data/eng/results/results.txt` so only collected words are linked.
7. **`packages/data/pipeline/06-meta.py`** reports `markdown/eng/` folder stats →
   `data/eng/stats/metadata.json`.
8. **`packages/data/pipeline/07-graph.py`** scans `markdown/eng/` for links and writes
   `packages/landing/public/graph.json` (readable) and
   `packages/landing/public/graph.min.json` (compact).
9. **`packages/landing`** (`@macron/landing`, Next.js 16 static export):
   `/` redirects to `/2d`; `/2d` renders the graph with d3-force
   (SVG), `/3d` renders it with 3d-force-graph
   (three.js/WebGL). Both fit the whole
   graph to the viewport after a loading screen and cycle node/link
   colors every few seconds.

## Usage

```bash
# pipeline (01 -> 07) — root Makefile cds into packages/data
make words                        # 01 -> packages/data/data/eng/words/
make tokens                       # 02 -> data/eng/tokens/
make frequency                    # 03 -> data/eng/frequency/frequency.sqlite + frequency.csv
make results                      # 04 -> data/eng/results/results.* (top 1000 with API results)
make md                           # 05 -> markdown/eng/*.md
make meta                         # 06 -> data/eng/stats/metadata.json
make graph                        # 07 -> packages/landing/public/graph*.json

# utilities
make frequency-reverse            # 03 variant, z -> a order
make convert                      # frequency.sqlite -> data/eng/frequency/frequency*.csv
make analysis                     # tokens.txt -> data/eng/stats/analysis.json (first-char histogram)
make serve                        # kill :8765, serve the site at :8765
```

`make serve` prints localhost / LAN / external URLs plus a scannable
QR code for the LAN address (`packages/data/scripts/serve.py`).
Direct equivalents: `make -C packages/data <target>` or
`cd packages/data && uv run python pipeline/05-md.py --limit 10`.

Everything is resumable — existing output files / DB rows are skipped,
so interrupted runs can be continued by re-running the same command.

## Frequency metrics

`frequency.csv` columns (from WordsAPI `/words/{word}/frequency`):

| column        | meaning                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `zipf`        | Zipf frequency score (~1–7): `log10` of occurrences per billion words. Higher = more common. `a` ≈ 7.28, rare words ≈ 1–2. Only ~18% of words have this data. |
| `per_million` | Expected occurrences per million words of English text (e.g. `effect` ≈ 26 per million).                                                                      |
| `diversity`   | 0–1 score: likelihood the word appears in a document drawn from a corpus. High diversity = appears across many different texts/domains.                       |

Rows with empty values are words the API has no frequency data for;
`convert.py` drops them so `frequency.csv` only lists measurable words.

## Output format

`markdown/eng/effect.md`:

```markdown
# effect

## [a](a.md) [phenomenon](phenomenon.md) [that](that.md) [follows](follows.md) ...

- **partOfSpeech**: [noun](noun.md)
- **synonyms**: [consequence](consequence.md), [event](event.md), ...
- **typeOf**: [phenomenon](phenomenon.md)
- **examples**:
  - [the](the.md) [effect](effect.md) [of](of.md) [sleep](sleep.md) [loss](loss.md)
```

## Deploy

`packages/landing` is set up for GitHub Pages via the **Pages artifact** in
`.github/workflows/ci.yaml`: push `master` and CI publishes `out/` to
`https://hieudoanm.github.io/macron` (base path `/macron`).

## Notes

- Pipeline scripts are stdlib-only; `packages/data/scripts/stopwords.py` needs `nltk`
  and `packages/data/scripts/serve.py` uses `segno` for the QR code — both in
  `packages/data/pyproject.toml`, installed into `packages/data/.venv` via
  `uv sync` (`make serve` prefers `.venv/bin/python` automatically).
- WordsAPI ToS allows caching API data for up to 24 hours; the full run
  is ~212k requests, so check your plan's rate limits.
- `packages/data/libs/log.py` provides the shared timestamped/colored logging
  used by all scripts.

## Contributing

Pipeline stages live in `packages/data/pipeline/` as numbered scripts
(`01`–`07`); every stage must stay resumable (skip existing outputs).
Utilities live in `packages/data/scripts/`, shared logging in
`packages/data/libs/log.py`, and `packages/data/Makefile` is the source of
truth for orchestration (the root `Makefile` mirrors its targets). See [`CONTRIBUTING.md`](CONTRIBUTING.md) and
[`AGENTS.md`](AGENTS.md) for conventions and gotchas.

## License

[MIT](LICENSE)
