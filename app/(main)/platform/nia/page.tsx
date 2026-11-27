import { Metadata } from 'next';
import NiaPageClient from '@/components/pages/NiaPageClient';

const DESCRIPTION =
  'Nia is the workspace for decision makers: Command Center, dashboards, ask and search, watchlists, recommendations, review queues, coordination and a full audit trail. English, Hindi, Telugu and Arabic.';

export const metadata: Metadata = {
  title: 'Nia for Decision Makers',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/nia' },
  openGraph: {
    title: 'Nia: the workspace where your people make the decisions',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function NiaPage() {
  return <NiaPageClient />;
}
