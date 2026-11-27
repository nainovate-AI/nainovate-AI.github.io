import { Metadata } from 'next';
import SalesSolutionClient from '@/components/pages/SalesSolutionClient';

const DESCRIPTION =
  'Renewal risk, open delivery issues and service levels next to every deal, with a suggested next step and a briefing before each customer meeting.';

export const metadata: Metadata = {
  title: 'Sales',
  description: DESCRIPTION,
  keywords: 'sales, pipeline, renewal risk, account briefing, expansion',
  alternates: { canonical: '/solutions/sales' },
  openGraph: { title: 'Sales | Nainovate', description: DESCRIPTION, images: ['/images/og-home.jpg'] },
};

export default function SalesSolutionPage() {
  return <SalesSolutionClient />;
}
