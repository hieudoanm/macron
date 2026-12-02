# 02 — Features

| Feature            | Package            | Description                                  |
| ------------------ | ------------------ | -------------------------------------------- |
| Words fetch        | `packages/data`    | Full WordsAPI word list → JSON + TXT         |
| Token filter       | `packages/data`    | Single-word tokens (~212k)                   |
| Frequency          | `packages/data`    | Zipf scores → sqlite + sorted CSVs + top-N   |
| Results            | `packages/data`    | First 1000 words with dictionary `results`   |
| Markdown KB        | `packages/data`    | One `.md` per word, definitions + relations  |
| Link graph         | `packages/data`    | `graph.json`/`graph.min.json` word relations |
| 2D viewer          | `packages/landing` | `/2d` — d3 force graph (CDN)                 |
| 3D viewer          | `packages/landing` | `/3d` — 3d-force-graph (CDN)                 |
| Resumability       | `packages/data`    | All stages skip existing outputs             |
| Stopwords          | `packages/data`    | NLTK-derived `data/eng/stopwords/`           |
| Analysis/meta      | `packages/data`    | `make analysis`, `make meta` stats           |
| Branding           | `assets/`          | SVG sources → PNG sync into `public/`        |
