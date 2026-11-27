import { Metadata } from 'next';
import CustomerSuccessSolutionClient from '@/components/pages/CustomerSuccessSolutionClient';

const DESCRIPTION =
  'Key accounts watched every day: late, short and warm deliveries, complaints and renewal dates on one screen, watchlists for accounts at risk and recommended next steps your account managers approve.';

export const metadata: Metadata = {
  title: 'Account management',
  description: DESCRIPTION,
  keywords: 'account management, key accounts, account health, renewal risk, account watchlists',
  alternates: { canonical: '/solutions/customer-success' },
  openGraph: { title: 'Account management | Nainovate', description: DESCRIPTION, images: ['/images/og-home.jpg'] },
};

export default function CustomerSuccessSolutionPage() {
  return <CustomerSuccessSolutionClient />;
}
