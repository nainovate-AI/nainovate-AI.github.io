import { Metadata } from 'next';
import SignalChainClient from '@/components/pages/SignalChainClient';

const DESCRIPTION =
  'Watchlists raise a signal, a recommendation proposes the next step with its evidence, a person approves, and the workflow runs. Every step linked and recorded.';

export const metadata: Metadata = {
  title: 'Signal chain: watch, recommend, act',
  description: DESCRIPTION,
  alternates: { canonical: '/decision-intelligence/signal-chain' },
  openGraph: {
    title: 'Signal chain: watch, recommend, act',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function SignalChainPage() {
  return <SignalChainClient />;
}
