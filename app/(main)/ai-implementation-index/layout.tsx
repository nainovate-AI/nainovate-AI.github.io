import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Enterprise AI Implementation Guide',
  description:
    'Why many AI pilots never reach production, the five stages from first experiments to AI in daily decisions, and what the organisations that succeed do differently.',
  keywords:
    'AI implementation, enterprise AI, AI deployment, AI governance, AI production, AI pilots, AI maturity',
  alternates: { canonical: '/ai-implementation-index' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Enterprise AI Implementation Guide | Nainovate',
    description:
      'Where AI pilots stall, and how organisations move from pilot to production.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Enterprise AI Implementation Guide',
    description:
      'Where AI pilots stall, and how organisations move from pilot to production.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
