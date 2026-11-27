import { Metadata } from 'next';
import DecisionIntelligenceClient from '@/components/pages/DecisionIntelligenceClient';

const DESCRIPTION =
  'How Nia takes a signal from your data to a recorded decision: ask, watchlists, recommendations, human approval, coordination across teams, and trace and audit.';

export const metadata: Metadata = {
  title: 'Decision intelligence',
  description: DESCRIPTION,
  alternates: { canonical: '/decision-intelligence' },
  openGraph: {
    title: 'Decision intelligence',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function DecisionIntelligencePage() {
  return <DecisionIntelligenceClient />;
}
