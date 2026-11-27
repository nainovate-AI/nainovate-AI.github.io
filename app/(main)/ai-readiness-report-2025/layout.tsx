import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Readiness Guide',
  description:
    'Is your organisation ready to use AI responsibly? A practical checklist across strategy, data, technology, people and governance, with the compliance requirements to plan for.',
  keywords:
    'AI readiness, AI maturity, AI governance, AI compliance, AI data readiness, responsible AI',
  alternates: { canonical: '/ai-readiness-report-2025' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'AI Readiness Guide | Nainovate',
    description:
      'A practical readiness checklist across strategy, data, technology, people and governance.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'AI Readiness Guide | Nainovate',
    description:
      'A practical readiness checklist for using AI responsibly.',
  },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
