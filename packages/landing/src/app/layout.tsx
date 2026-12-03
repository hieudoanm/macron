import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import type { FC, ReactNode } from 'react';
import { BASE_PATH } from '@/lib/paths';
import './globals.css';

const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('macron-theme');if(!t){t='macron-dark';}document.documentElement.setAttribute('data-theme',t);}catch(e){}})();`;

const inter = Inter({ subsets: ['latin'] });

const DESCRIPTION =
  'macron turns the WordsAPI word list into a linked markdown knowledge base and an interactive word-relationship graph — 51k words, 1,000 linked pages, 36k relationships.';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/macron/'),
  title: {
    default: 'macron — word knowledge graph',
    template: '%s — macron',
  },
  description: DESCRIPTION,
  keywords: [
    'word graph',
    'lexicon',
    'knowledge base',
    'zipf frequency',
    'markdown',
    'data pipeline',
    'static site',
  ],
  authors: [{ name: 'hieudoan', url: 'https://github.com/hieudoanm/macron' }],
  category: 'science',
  openGraph: {
    siteName: 'macron',
    type: 'website',
    title: 'macron — word knowledge graph',
    description: DESCRIPTION,
    url: 'https://hieudoanm.github.io/macron/',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
  icons: {
    icon: [
      { url: `${BASE_PATH}/favicon.ico`, sizes: 'any' },
      { url: `${BASE_PATH}/favicon.svg`, type: 'image/svg+xml' },
    ],
  },
};

const JSON_LD = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      name: 'macron',
      url: 'https://hieudoanm.github.io/macron/',
      description: DESCRIPTION,
    },
    {
      '@type': 'SoftwareApplication',
      name: 'macron',
      applicationCategory: 'EducationalApplication',
      description: DESCRIPTION,
      url: 'https://hieudoanm.github.io/macron/',
      codeRepository: 'https://github.com/hieudoanm/macron',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    },
  ],
};

interface RootLayoutProps {
  children: ReactNode;
}

const RootLayout: FC<RootLayoutProps> = ({ children }) => (
  <html
    lang="en"
    data-theme="macron-dark"
    suppressHydrationWarning
    className={`scroll-smooth antialiased motion-reduce:scroll-auto ${inter.className}`}>
    <body className="m-0 leading-relaxed">
      <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />
      {children}
    </body>
  </html>
);

export default RootLayout;
