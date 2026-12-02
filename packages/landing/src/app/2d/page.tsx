import type { Metadata } from 'next';
import Graph2D from '@/components/Graph2D';

export const metadata: Metadata = {
  title: 'macron — word graph (2D)',
};

const Graph2DPage = () => <Graph2D />;

export default Graph2DPage;
