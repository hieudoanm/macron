# 11 — Deployment

- **Site:** `docs/` is the GitHub Pages root (`.nojekyll` present);
  `index.html` redirects to the 2D viewer. Regenerate `graph*.json` via
  `make graph` then push.
- **Data/markdown:** generated locally; committed selectively per
  convention (don't commit `data/` artifacts or `markdown/` unless asked).
- **Local preview:** `make serve` → `:8765` with LAN URLs + QR.
