# assets/

Canonical branding for macron.

## Layout

```text
assets/
├── branding/
│   ├── svg/           # canonical sources (logo.svg, og.svg)
│   └── png/           # generated output — never edit
├── svg-to-png.sh      # svg/* -> png/* via rsvg-convert
└── sync-assets.sh     # branding -> packages/landing/public/
```

## Regenerating

```bash
assets/svg-to-png.sh     # requires rsvg-convert (brew install librsvg)
assets/sync-assets.sh    # copies logo.svg, renders og.png + favicon.ico
```

`sync-assets.sh` also renders `favicon.ico` when ImageMagick (`magick`) is
installed.

## Content rules

- `logo.svg` is a 420×420 rounded mark: the hexagon word-graph on the dark
  `#0f1115` ground with `#7cc4ff` nodes, `#3a4a63` edges and a `#ffd166`
  centre accent — the same motif as `packages/landing/public/favicon.svg`.
- `og.svg` is 1280×640: the mark, the `macron` wordmark, the
  "word-relationship graph" tagline and the site URL, with a faint node
  graph on the right.
- Palette comes from `packages/landing/src/app/globals.css` — keep the SVGs
  in sync with it.
