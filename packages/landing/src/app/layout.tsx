import type { Metadata } from 'next';
import type { FC, ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://hieudoanm.github.io/macron/'),
  title: {
    default: 'macron — word graph',
    template: '%s — macron',
  },
  description:
    'Interactive word-relationship graph generated from the macron markdown knowledge base.',
};

const RootLayout: FC<{ children: ReactNode }> = ({ children }) => (
  <html lang="en">
    <body>{children}</body>
  </html>
);

export default RootLayout;
