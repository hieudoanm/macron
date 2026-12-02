/* eslint-disable @typescript-eslint/no-explicit-any */
// Globals injected by CDN scripts (see src/lib/useScript.ts).
// d3 ships real types via @types/d3; 3d-force-graph has none, so its
// instance is `any` — chaining is type-loose by design.

declare global {
  interface Window {
    d3?: typeof import('d3');
    ForceGraph3D?: () => (el: HTMLElement) => any;
  }
}

export {};
