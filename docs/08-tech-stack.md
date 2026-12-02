# 08 — Tech Stack

| Layer         | Technology                                              |
| ------------- | ------------------------------------------------------- |
| Monorepo      | pnpm workspaces + Turborepo (root)                     |
| Pipeline      | Python ≥3.12,<3.16, stdlib-first (`urllib`, `sqlite3`)  |
| Data project  | `macron-data` uv project (`packages/data/pyproject.toml`) |
| Deps          | `nltk`, `segno==1.6.6`; dev: `pytest`, `ruff`           |
| WordsAPI      | External dictionary API (frequency + results)           |
| Landing       | Next.js 16 App Router, React 19, TypeScript, static export |
| Graph libs    | d3 + 3d-force-graph via jsDelivr CDN (runtime `useScript`) |
| Orchestration | GNU Make — root delegates to `packages/data/Makefile`   |
| Deploy        | GitHub Pages from `packages/landing/out` at `/macron`   |
| Logging       | `packages/data/libs/log.py` shared helper               |
| Git hooks     | Husky + lint-staged (prettier) + commitlint (root)      |
