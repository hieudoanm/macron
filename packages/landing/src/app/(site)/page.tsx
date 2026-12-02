import type { Metadata, NextPage } from 'next';
import type { FC } from 'react';
import CTA from '@/components/molecules/CTA';
import Features, { type Feature } from '@/components/molecules/Features';
import Hero from '@/components/molecules/Hero';
import SectionHead from '@/components/molecules/SectionHead';
import Terminal from '@/components/molecules/Terminal';
import {
  PiChartBar,
  PiFiles,
  PiGraph,
  PiLinkSimple,
  PiLightning,
  PiTextAa,
} from 'react-icons/pi';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
};

const GITHUB = 'https://github.com/hieudoanm/macron';

const FEATURES: Feature[] = [
  {
    icon: PiFiles,
    title: '51k words, frequency-scored',
    body: 'Every word from the WordsAPI list is ranked with a Zipf frequency score, so common words and rare words are never treated as equals.',
  },
  {
    icon: PiLinkSimple,
    title: 'A linked markdown knowledge base',
    body: 'Each result word gets its own markdown page — definitions, synonyms, and cross-links to every related word in the corpus.',
  },
  {
    icon: PiGraph,
    title: 'Interactive word graph',
    body: 'The top 1,000 words form a force-directed graph of 36,327 relationships, explorable in 2D or immersive 3D right in the browser.',
  },
  {
    icon: PiChartBar,
    title: 'Frequency as structure',
    body: 'Zipf scores drive the analysis — the pipeline measures how word frequency shapes the shape of the lexicon itself.',
  },
  {
    icon: PiTextAa,
    title: 'Plain markdown output',
    body: 'No database, no server, no framework — the knowledge base is plain .md files you can grep, edit, or publish anywhere.',
  },
  {
    icon: PiLightning,
    title: 'Resumable pipeline',
    body: 'Seven make targets take raw API data to graph JSON. Every stage skips finished work, so re-runs are cheap and safe.',
  },
];

const HERO_LINES = [
  '$ make graph',
  'graph.min.json — 1,000 nodes · 36,327 links',
  '$ open https://hieudoanm.github.io/macron/2d/',
];

const DEMO_TERMINALS: { caption: string; lines: string[]; wide?: boolean }[] = [
  {
    caption: 'Pipeline run',
    lines: [
      '$ make frequency',
      'frequency.csv — 51,641 words · zipf scored',
      '$ make md',
      'markdown/eng — 1,000 pages generated',
      '$ make graph',
      'graph.min.json — 1,000 nodes · 36,327 links',
    ],
    wide: true,
  },
  {
    caption: 'Lexicon stats',
    lines: [
      '$ wc -l data/eng/results/results.txt',
      '1000 data/eng/results/results.txt',
      '$ head -1 frequency.csv',
      'word,zipf,per_million,diversity',
    ],
  },
  {
    caption: 'Explore the graph',
    lines: [
      '$ open /2d/',
      '2D force graph — drag nodes, hover for degree',
      '$ open /3d/',
      '3D view — scroll to zoom, drag to rotate',
    ],
  },
];

const STEPS = [
  {
    title: 'Collect',
    body: 'Fetch definitions, synonyms, and examples for hundreds of thousands of words from WordsAPI into a resumable local store.',
    snippet: 'make words · make tokens',
  },
  {
    title: 'Score',
    body: 'Attach a Zipf frequency score to every word so the pipeline knows which words matter most to speakers.',
    snippet: 'make frequency — frequency.csv',
  },
  {
    title: 'Link',
    body: 'Generate one markdown page per result word, cross-linking every word that appears in its definitions and synonyms.',
    snippet: 'make md · make meta — markdown/eng/',
  },
  {
    title: 'Explore',
    body: 'Emit graph JSON and serve it with zero-build 2D and 3D viewers — d3 and 3d-force-graph, no framework.',
    snippet: 'make graph — graph.min.json',
  },
];

const StepCard: FC<{ step: (typeof STEPS)[number]; index: number }> = ({
  step,
  index,
}) => (
  <article className="card border-base-300 bg-base-100 rounded-2xl border p-6">
    <span className="text-accent mb-2 block font-mono text-sm font-semibold">
      {String(index + 1).padStart(2, '0')}
    </span>
    <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
      {step.title}
    </h3>
    <p className="text-base-content/60 text-sm">{step.body}</p>
    <code className="border-base-300 bg-base-200 text-base-content/60 mt-4 block overflow-x-auto rounded-lg border px-3 py-2 font-mono text-xs">
      {step.snippet}
    </code>
  </article>
);

const HomePage: NextPage = () => (
  <main>
    <Hero
      title="Every word is a node. Every definition is an edge."
      description="macron (“Markdown + Neuron”) crawls the WordsAPI word list, scores it by frequency, and weaves it into a linked markdown knowledge base and an interactive word-relationship graph you can explore in 2D or 3D."
      primary={{ label: 'Explore the graph', href: '/2d/' }}
      secondary={{ label: 'See how it works', href: '#how-it-works' }}
      stats={[
        { value: '51.6k+', label: 'zipf-scored words' },
        { value: '1,000', label: 'linked markdown pages' },
        { value: '36k+', label: 'graph relationships' },
      ]}>
      <Terminal lines={HERO_LINES} />
    </Hero>

    <Features
      title="A knowledge base you can actually explore"
      description="Frequency-scored words, cross-linked markdown, and a force-directed graph — all generated by a resumable pipeline."
      features={FEATURES}
    />

    <section id="demo" className="bg-base-200 py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead
          title="See it in action"
          description="Real pipeline output and graph stats — no mockups."
        />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {DEMO_TERMINALS.map((t) => (
            <Terminal
              key={t.caption}
              lines={t.lines}
              className={t.wide ? 'lg:col-span-2' : ''}
            />
          ))}
        </div>
      </div>
    </section>

    <section id="how-it-works" className="py-20">
      <div className="mx-auto w-full max-w-6xl px-5">
        <SectionHead
          title="How it works"
          description="From raw word lists to an explorable graph in four stages."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step, i) => (
            <StepCard key={step.title} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>

    <section id="graph" className="bg-base-200 py-20">
      <div className="mx-auto w-full max-w-3xl px-5">
        <SectionHead
          title="Two ways to explore"
          description="The same graph data, rendered two ways — pick your poison."
        />
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <article className="card border-base-300 bg-base-100 rounded-2xl border p-6">
            <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
              2D force graph
            </h3>
            <p className="text-base-content/60 text-sm">
              A d3 force simulation with draggable nodes and hover details —
              fast, precise, and easy to scan.
            </p>
            <a href="/2d/" className="btn btn-primary mt-4">
              Open 2D graph
            </a>
          </article>
          <article className="card border-base-300 bg-base-100 rounded-2xl border p-6">
            <h3 className="text-base-content m-0 mb-2 text-lg font-bold">
              3D force graph
            </h3>
            <p className="text-base-content/60 text-sm">
              A WebGL 3D view with scroll zoom and drag rotation — the full
              36k-link structure in immersive space.
            </p>
            <a href="/3d/" className="btn btn-primary mt-4">
              Open 3D graph
            </a>
          </article>
        </div>
      </div>
    </section>

    <CTA
      title="Explore the shape of the English lexicon"
      description="1,000 words, 36,327 relationships — generated entirely by a resumable pipeline you can run yourself."
      primary={{ label: 'Open the graph', href: '/2d/' }}
      secondary={{ label: 'View source', href: GITHUB, external: true }}
    />
  </main>
);

export default HomePage;
