import { Metadata } from 'next';
import FlowPageClient from '@/components/pages/FlowPageClient';

const DESCRIPTION =
  'Workflows in Nainovate: review queues where AI does the first pass and a person decides. Approvals before any change to data, schedules, pipelines and a full audit trail.';

export const metadata: Metadata = {
  title: 'Workflows',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/flow' },
  openGraph: {
    title: 'Workflows: AI does the first pass, people make the call',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function FlowPage() {
  return <FlowPageClient />;
}
