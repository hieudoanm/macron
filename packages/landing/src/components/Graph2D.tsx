'use client';

import type { D3DragEvent } from 'd3';
import type {
  Simulation,
  SimulationLinkDatum,
  SimulationNodeDatum,
  ZoomBehavior,
  ZoomTransform,
} from 'd3';
import { useEffect, useRef, useState } from 'react';
import type { FC } from 'react';
import { useScript } from '@/lib/useScript';
import { BASE_PATH, GRAPH_MIN_URL } from '@/lib/paths';

const D3_URL = 'https://cdn.jsdelivr.net/npm/d3@7';
const PALETTE = [
  '#ff5252',
  '#3b82f6',
  '#ffd166',
  '#ff4dd2',
  '#4ade80',
  '#22d3ee',
];

interface GraphNode extends SimulationNodeDatum {
  id: string;
  file: string;
  deg: number;
}

interface GraphLink extends SimulationLinkDatum<GraphNode> {
  weight: number;
}

type RawGraph = {
  nodes: [string, string][];
  links: [string, string, number][];
};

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
    <span className="hint">drag to pan · scroll to zoom</span>
    <span className="hint">double-click / R to stir</span>
  </div>
);

const Graph2D: FC = () => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [elapsed, setElapsed] = useState('0s');
  const loaded = useScript(D3_URL);

  useEffect(() => {
    const d3 = window.d3;
    if (!loaded || !d3 || !svgRef.current) return;

    const svg = d3.select(svgRef.current);
    const width = () => window.innerWidth;
    const height = () => window.innerHeight;
    let colorIdx = 1;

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

    let simulation: Simulation<GraphNode, undefined> | null = null;
    let stirInterval = 0;
    let fitTimeout = 0;
    let hideTimeout = 0;
    let stir: (() => void) | null = null;

    const cleanup = () => {
      window.clearInterval(timer);
      window.clearInterval(stirInterval);
      window.clearTimeout(fitTimeout);
      window.clearTimeout(hideTimeout);
      window.removeEventListener('keydown', onKey);
      simulation?.stop();
      svg.selectAll('*').interrupt();
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'r' || e.key === 'R') stir?.();
    };

    const zoom: ZoomBehavior<SVGSVGElement, unknown> = d3
      .zoom<SVGSVGElement, unknown>()
      .on('zoom', (event) => {
        g.attr('transform', event.transform.toString());
      });
    svg.call(zoom);
    const g = svg.append('g');

    fetch(GRAPH_MIN_URL)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status} — run 'make graph' first`);
        return r.json() as Promise<RawGraph>;
      })
      .then((raw) => {
        const degree = new Map<string, number>();
        for (const [s, t] of raw.links) {
          degree.set(s, (degree.get(s) || 0) + 1);
          degree.set(t, (degree.get(t) || 0) + 1);
        }

        const nodes: GraphNode[] = raw.nodes.map(([id, file]) => ({
          id,
          file,
          deg: degree.get(id) || 0,
        }));
        const links: GraphLink[] = raw.links.map(([s, t, w]) => ({
          source: s,
          target: t,
          weight: w,
        }));

        const nn = document.getElementById('nn');
        const nl = document.getElementById('nl');
        if (nn) nn.textContent = String(nodes.length);
        if (nl) nl.textContent = String(links.length);

        const sim = d3
          .forceSimulation(nodes)
          .force(
            'link',
            d3
              .forceLink<GraphNode, GraphLink>(links)
              .id((d) => d.id)
              .distance(60)
          )
          .force('charge', d3.forceManyBody().strength(-120))
          .force('center', d3.forceCenter(width() / 2, height() / 2))
          .force('collide', d3.forceCollide(12));
        simulation = sim;

        const link = g
          .append('g')
          .selectAll<SVGLineElement, GraphLink>('line')
          .data(links)
          .join('line')
          .attr('class', 'link')
          .attr('stroke-width', (d) => Math.min(3, 0.5 + d.weight * 0.3));

        const drag = d3
          .drag<SVGCircleElement, GraphNode>()
          .on('start', (event: D3DragEvent<SVGCircleElement, GraphNode, GraphNode>, d) => {
            if (!event.active) sim.alphaTarget(0.3).restart();
            d.fx = d.x ?? null;
            d.fy = d.y ?? null;
          })
          .on('drag', (event: D3DragEvent<SVGCircleElement, GraphNode, GraphNode>, d) => {
            d.fx = event.x;
            d.fy = event.y;
          })
          .on('end', (event: D3DragEvent<SVGCircleElement, GraphNode, GraphNode>, d) => {
            if (!event.active) sim.alphaTarget(0);
            d.fx = null;
            d.fy = null;
          });

        const node = g
          .append('g')
          .selectAll<SVGCircleElement, GraphNode>('circle')
          .data(nodes)
          .join('circle')
          .attr('class', 'node')
          .attr('r', 4)
          .call(drag);

        const tooltip = document.getElementById('tooltip');
        node
          .on('mouseover', (event, d) => {
            if (tooltip) {
              tooltip.innerHTML =
                `<b>${d.id}</b><br/>` +
                `${d.file}<br/>` +
                `<span class="deg">degree: ${d.deg}</span>`;
              tooltip.style.display = 'block';
            }
          })
          .on('mousemove', (event) => {
            if (tooltip) {
              tooltip.style.left = event.clientX + 12 + 'px';
              tooltip.style.top = event.clientY + 12 + 'px';
            }
          })
          .on('mouseout', () => {
            if (tooltip) tooltip.style.display = 'none';
          });

        sim.on('tick', () => {
          link
            .attr('x1', (d) => (d.source as GraphNode).x ?? 0)
            .attr('y1', (d) => (d.source as GraphNode).y ?? 0)
            .attr('x2', (d) => (d.target as GraphNode).x ?? 0)
            .attr('y2', (d) => (d.target as GraphNode).y ?? 0);
          node
            .attr('cx', (d) => d.x ?? 0)
            .attr('cy', (d) => d.y ?? 0);
        });

        stir = () => {
          colorIdx = (colorIdx + 1) % PALETTE.length;
          document.documentElement.style.setProperty(
            '--node-color',
            PALETTE[colorIdx]
          );
          nodes.forEach((d) => {
            d.fx = null;
            d.fy = null;
            d.x = (d.x ?? 0) + (Math.random() - 0.5) * 80;
            d.y = (d.y ?? 0) + (Math.random() - 0.5) * 80;
          });
          node
            .interrupt()
            .transition()
            .duration(80)
            .attr('r', 7)
            .transition()
            .duration(900)
            .attr('r', 4);
          sim.alpha(1).restart();
        };
        svg.on('dblclick', stir);
        window.addEventListener('keydown', onKey);
        stirInterval = window.setInterval(stir, 3000);

        const fitView = () => {
          const xs = nodes.map((d) => d.x ?? 0).sort((a, b) => a - b);
          const ys = nodes.map((d) => d.y ?? 0).sort((a, b) => a - b);
          const pct = (arr: number[], p: number) =>
            arr[Math.floor(arr.length * p)];
          const x0 = pct(xs, 0.01);
          const x1 = pct(xs, 0.99);
          const y0 = pct(ys, 0.01);
          const y1 = pct(ys, 0.99);
          const cx = xs.reduce((a, b) => a + b, 0) / xs.length;
          const cy = ys.reduce((a, b) => a + b, 0) / ys.length;
          const fitK = Math.min(
            (width() - 80) / Math.max(x1 - x0, 1),
            (height() - 80) / Math.max(y1 - y0, 1)
          );
          const k = Math.min(fitK * 0.8, 2);
          const transform: ZoomTransform = d3.zoomIdentity
            .translate(width() / 2 - cx * k, height() / 2 - cy * k)
            .scale(k);
          svg
            .transition()
            .duration(1200)
            .ease(d3.easeCubicInOut)
            .call(zoom.transform, transform)
            .on('end', hideLoader);
        };
        fitTimeout = window.setTimeout(fitView, 6000);
        hideTimeout = window.setTimeout(hideLoader, 9000);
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
      <svg id="graph" ref={svgRef} />
      <Loader elapsed={elapsed} />
      <div id="tooltip" />
      <Hud />
    </>
  );
};

export default Graph2D;
