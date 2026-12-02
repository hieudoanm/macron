import type { FC, ReactNode } from 'react';
import './graph.css';

interface GraphLayoutProps {
  children: ReactNode;
}

const GraphLayout: FC<GraphLayoutProps> = ({ children }) => <>{children}</>;

export default GraphLayout;
