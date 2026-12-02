# 03 — User Stories

- **As a visitor**, I want to open the site and see the word graph
  immediately. *Acceptance:* `/` redirects to `/2d/`; graph loads behind a
  loading screen.
- **As a researcher**, I want frequency-ranked word data. *Acceptance:*
  `packages/data/data/eng/frequency/frequency.csv` sorted by zipf desc.
- **As a maintainer**, I want to re-run a stage without redoing work.
  *Acceptance:* `make <stage>` skips existing files/rows.
- **As a reader**, I want per-word markdown with links to related words.
  *Acceptance:* `markdown/eng/<word>.md` links only words in
  `results.txt`.
- **As a developer**, I want the pipeline and site as separate packages so
  the data layer can change without touching the UI. *Acceptance:*
  `packages/data` has no dependency on `packages/landing`; the graph JSON
  contract in `packages/landing/public/` is the only coupling.
