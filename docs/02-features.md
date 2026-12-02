# 02 — Features

| Feature            | Description                                       |
| ------------------ | ------------------------------------------------- |
| Words fetch        | Full WordsAPI word list → JSON + TXT              |
| Token filter       | Single-word tokens (~212k)                        |
| Frequency          | Zipf scores → sqlite + sorted CSVs + top-N cuts   |
| Results            | First 1000 words with dictionary `results`        |
| Markdown KB        | One `.md` per word, definitions + relations       |
| Link graph         | `graph.json`/`graph.min.json` word-relationship   |
| 2D viewer          | `2d.html` + d3 force graph                        |
| 3D viewer          | `3d.html` + 3d-force-graph                        |
| Resumability       | All stages skip existing outputs                  |
| Stopwords          | NLTK-derived `data/eng/stopwords/`                |
| Analysis/meta      | `make analysis`, `make meta` stats                |
