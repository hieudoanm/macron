// GitHub Pages project site lives under /macron/ in production builds;
// next.config.ts applies the same basePath to Next.js routing/assets.
export const BASE_PATH =
  process.env.NODE_ENV === 'production' ? '/macron' : '';

export const GRAPH_MIN_URL = `${BASE_PATH}/graph.min.json`;
