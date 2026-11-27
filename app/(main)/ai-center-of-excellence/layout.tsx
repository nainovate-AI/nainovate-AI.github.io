import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI centre of excellence',
  description:
    'Set up an AI centre of excellence with Nainovate: an operating model, standards every agent must meet, and the GenX and Nia platform to build and run agents on.',
  keywords:
    'AI Center of Excellence, AI CoE, enterprise AI governance, AI strategy, AI risk management, AI operating model',
  alternates: { canonical: '/ai-center-of-excellence' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'AI centre of excellence | Nainovate',
    description:
      'One set of rules and one platform for every AI programme in your organisation.',
    type: 'website',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
