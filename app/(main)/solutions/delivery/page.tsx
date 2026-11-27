import { Metadata } from 'next';
import DeliverySolutionClient from '@/components/pages/DeliverySolutionClient';

const DESCRIPTION =
  'Route, truck, warehouse and roster risk raised before it hits a customer, a recovery plan for the operations head to approve, and one coordinated response with customer service and account management.';

export const metadata: Metadata = {
  title: 'Operations and dispatch',
  description: DESCRIPTION,
  keywords: 'operations, dispatch, route risk, fleet and warehouse capacity, new-store rollout',
  alternates: { canonical: '/solutions/delivery' },
  openGraph: { title: 'Operations and dispatch | Nainovate', description: DESCRIPTION, images: ['/images/og-home.jpg'] },
};

export default function DeliverySolutionPage() {
  return <DeliverySolutionClient />;
}
