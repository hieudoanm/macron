# 03 — User Stories

- **As a visitor**, I want to open the site and see the word graph
  immediately. *Acceptance:* `index.html` redirects to `2d.html`; graph
  loads behind a loading screen.
- **As a researcher**, I want frequency-ranked word data. *Acceptance:*
  `data/eng/frequency/frequency.csv` sorted by zipf desc.
- **As a maintainer**, I want to re-run a stage without redoing work.
  *Acceptance:* `make <stage>` skips existing files/rows.
- **As a reader**, I want per-word markdown with links to related words.
  *Acceptance:* `markdown/eng/<word>.md` links only words in
  `results.txt`.
