# AGENTS.md — assets

Rules for working in `assets/`.

## Structure

- `branding/svg/*.svg` — canonical logo/OG sources
- `branding/png/` — generated output (never edit PNGs directly)
- `svg-to-png.sh`, `sync-assets.sh` — regeneration scripts

## Commands

```bash
./assets/svg-to-png.sh            # regenerate PNGs (requires rsvg-convert)
./assets/sync-assets.sh           # copy branding into packages/landing/public/
```

## Conventions

- SVGs are the sources of truth; PNGs are generated — after editing an SVG,
  run `svg-to-png.sh`, and `sync-assets.sh` too if it feeds the landing page.
- `logo.svg` is a 420×420 rounded mark (hexagon word-graph); `og.svg` is
  1280×640. Palette matches `packages/landing/src/app/globals.css`:
  `#0f1115` background, `#7cc4ff` nodes, `#3a4a63` edges, `#ffd166` accent.
- `public/favicon.svg` in the landing package renders the same hexagon
  motif at 64×64 — keep it visually consistent with `logo.svg`.

## Validation

Regenerated PNGs committed alongside the SVG change; landing page assets in
sync after `sync-assets.sh`.

## Brand mark

- The logo/favicon glyph must come from a **`react-icons/pi` (Phosphor) icon
  SVG** — the same icon set the landing page uses — not a hand-drawn path.
  Keep the existing background/stroke styling when swapping glyphs.
