# 09 — Testing Strategy

- **Frontend check** — `node --check docs/2d.js docs/3d.js`.
- **Resumability** — re-running any `make <stage>` must skip existing
  outputs (primary correctness invariant).
- **Data sanity** — spot-check `frequency.csv` zipf ordering, `results.*`
  membership against `frequency_5000.csv`, markdown link targets ⊆
  `results.txt`.
- **Acceptance:** all stages run end-to-end; graph JSON regenerates;
  viewers load.
