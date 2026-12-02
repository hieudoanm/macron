'use client';

import { useEffect, useRef, useState } from 'react';
import type { FC } from 'react';
import { useScript } from '@/lib/useScript';
import { BASE_PATH, GRAPH_MIN_URL } from '@/lib/paths';

const FORGEGRAPH_URL = 'https://unpkg.com/3d-force-graph@1';
const PALETTE = [
  '#ff5252',
  '#3b82f6',
  '#ffd166',
  '#ff4dd2',
  '#4ade80',
  '#22d3ee',
];

const Loader: FC<{ elapsed: string }> = ({ elapsed }) => (
  <div id="loader">
    <div>
      <span id="elapsed">{elapsed}</span>
    </div>
    <div>
      <span className="ldot" />
      <span className="ldot d2" />
      <span className="ldot d3" />
    </div>
    <div>graphing</div>
  </div>
);

const Hud: FC = () => (
  <div id="hud">
    <b>macron graph</b> (<a href={`${BASE_PATH}/3d/`}>3D</a> ·{' '}
    <a href={`${BASE_PATH}/2d/`}>2D</a>)
    <br />
    nodes: <span id="nn">0</span> · links: <span id="nl">0</span>
    <br />
    <span className="hint">drag to orbit · scroll to zoom</span>
  </div>
);

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type GraphInstance = any;

const Graph3D: FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [elapsed, setElapsed] = useState('0s');
  const loaded = useScript(FORGEGRAPH_URL);

  useEffect(() => {
    if (!loaded || !containerRef.current) return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const ForceGraph3D = (window as any).ForceGraph3D as
      | (() => (el: HTMLElement) => GraphInstance)
      | undefined;
    if (!ForceGraph3D) return;

    let colorIdx = 1;
    let nodeColor = PALETTE[colorIdx];

    const startTime = performance.now();
    const timer = window.setInterval(() => {
      setElapsed(`${((performance.now() - startTime) / 1000).toFixed(0)}s`);
    }, 250);

    const hideLoader = () => {
      window.clearInterval(timer);
      const loader = document.getElementById('loader');
      if (loader) {
        loader.style.opacity = '0';
        window.setTimeout(() => {
          loader.style.display = 'none';
        }, 3000);
      }
    };

    const hexA = (hex: string, a: number) => {
      const n = parseInt(hex.slice(1), 16);
      return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
    };

    let graph: GraphInstance | null = null;
    let colorInterval = 0;
    let zoomTimeout = 0;
    let hideTimeout1 = 0;
    let hideTimeout2 = 0;

    const cleanup = () => {
      window.clearInterval(timer);
      window.clearInterval(colorInterval);
      window.clearTimeout(zoomTimeout);
      window.clearTimeout(hideTimeout1);
      window.clearTimeout(hideTimeout2);
      graph?._destructor?.();
    };

    fetch(GRAPH_MIN_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status} — run 'make graph' first`);
        return r.json();
      })
      .then((raw: { nodes: [string, string][]; links: [string, string, number][] }) => {
        const degree = new Map<string, number>();
        for (const [s, t] of raw.links) {
          degree.set(s, (degree.get(s) || 0) + 1);
          degree.set(t, (degree.get(t) || 0) + 1);
        }

        const nodes = raw.nodes.map(([id, file]) => ({
          id,
          file,
          deg: degree.get(id) || 0,
        }));
        const links = raw.links.map(([s, t, w]) => ({
          source: s,
          target: t,
          weight: w,
        }));

        const nn = document.getElementById('nn');
        const nl = document.getElementById('nl');
        if (nn) nn.textContent = String(nodes.length);
        if (nl) nl.textContent = String(links.length);

        const container = containerRef.current;
        if (!container) return cleanup;
        graph = ForceGraph3D()(container)
          .backgroundColor('#0f1115')
          .nodeLabel(
            (n: { id: string; file: string; deg: number }) =>
              `${n.id} — ${n.file} (degree ${n.deg})`
          )
          .nodeColor(() => nodeColor)
          .nodeVal((n: { deg: number }) =>
            Math.min(4, 0.4 + Math.sqrt(n.deg) * 0.3)
          )
          .nodeResolution(8)
          .linkColor(() => hexA(nodeColor, 0.2))
          .linkWidth((l: { weight: number }) =>
            Math.min(2, 0.4 + l.weight * 0.2)
          )
          .linkOpacity(0.5)
          .cooldownTicks(100)
          .onEngineStop(() =>
            window.setTimeout(() => graph?.pauseAnimation?.(), 3000)
          )
          .graphData({ nodes, links });

        zoomTimeout = window.setTimeout(
          () => graph?.zoomToFit(1200, 100),
          5000
        );
        hideTimeout1 = window.setTimeout(hideLoader, 7000);
        hideTimeout2 = window.setTimeout(hideLoader, 10000);

        colorInterval = window.setInterval(() => {
          colorIdx = (colorIdx + 1) % PALETTE.length;
          nodeColor = PALETTE[colorIdx];
          graph
            ?.nodeColor(() => nodeColor)
            .linkColor(() => hexA(nodeColor, 0.2))
            .graphData({ nodes, links });
          graph?.d3ReheatSimulation();
        }, 3000);
      })
      .catch((error) => {
        hideLoader();
        console.error(error);
        alert(
          "failed to load graph.min.json — run 'make graph' and serve via HTTP"
        );
      });

    return cleanup;
  }, [loaded]);

  return (
    <>
      <div id="graph" ref={containerRef} />
      <Loader elapsed={elapsed} />
      <Hud />
    </>
  );
};

export default Graph3D;
