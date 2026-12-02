import type { FC, ReactNode } from 'react';
import Footer from '@/components/molecules/Footer';
import Navbar from '@/components/molecules/Navbar';

const GITHUB = 'https://github.com/hieudoanm/macron';
const LOGO =
  process.env.NODE_ENV === 'production' ? '/macron/logo.svg' : '/logo.svg';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'Demo', href: '#demo' },
  { label: 'How it works', href: '#how-it-works' },
  { label: 'Graph 2D', href: '/2d/' },
  { label: 'Graph 3D', href: '/3d/' },
];

interface SiteLayoutProps {
  children: ReactNode;
}

const SiteLayout: FC<SiteLayoutProps> = ({ children }) => (
  <div className="bg-base-100 text-base-content min-h-dvh">
    <Navbar name="macron" logoSrc={LOGO} links={NAV_LINKS} githubUrl={GITHUB} />
    {children}
    <Footer
      name="macron"
      tagline="Markdown + Neuron · word knowledge graph · MIT licensed"
      githubUrl={GITHUB}
    />
  </div>
);

export default SiteLayout;
