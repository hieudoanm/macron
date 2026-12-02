# 08 — Tech Stack

| Layer        | Technology                                       |
| ------------ | ------------------------------------------------ |
| Pipeline     | Python 3, stdlib-first (`urllib`, `sqlite3`)     |
| Deps         | `nltk`, `segno` via `.venv`/`pyproject.toml`     |
| WordsAPI     | External dictionary API (frequency + results)    |
| Graph site   | Vanilla HTML/CSS/JS; d3 + 3d-force-graph via CDN |
| Orchestration| GNU Make (source of truth for stages)            |
| Deploy       | GitHub Pages from `docs/` (`.nojekyll`)          |
| Logging      | `libs/log.py` shared helper                      |
