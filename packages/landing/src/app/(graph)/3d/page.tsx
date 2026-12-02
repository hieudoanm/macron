import type { Metadata } from 'next';
import Graph3D from '@/components/Graph3D';

export const metadata: Metadata = {
  title: 'macron — word graph (3D)',
};

const Graph3DPage = () => <Graph3D />;

export default Graph3DPage;
