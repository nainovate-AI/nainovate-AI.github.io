import { Metadata } from 'next';
import CustomerSupportSolutionClient from '@/components/pages/CustomerSupportSolutionClient';

const DESCRIPTION =
  'Sourced draft replies from delivery records and policies for customer service agents; repeat complaints and root causes for leads; issues shared with dispatch, quality and account management. A person sends every reply and approves every change.';

export const metadata: Metadata = {
  title: 'Customer service',
  description: DESCRIPTION,
  keywords: 'customer service AI, sourced draft replies, delivery complaints, escalation, root cause, service dashboard',
  alternates: { canonical: '/solutions/customer-support' },
  openGraph: { title: 'Customer service | Nainovate', description: DESCRIPTION, images: ['/images/og-home.jpg'] },
};

export default function CustomerSupportSolutionPage() {
  return <CustomerSupportSolutionClient />;
}
