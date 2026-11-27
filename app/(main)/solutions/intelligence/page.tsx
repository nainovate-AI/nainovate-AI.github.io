import { Metadata } from 'next';
import IntelligencePageClient from '@/components/pages/IntelligencePageClient';

export const metadata: Metadata = {
  title: 'Analytics and compliance',
  description: 'Dashboards per team, plain-language questions over your own data, and scheduled watchlists for compliance and quality, with a full audit trail.',
  alternates: { canonical: '/solutions/intelligence' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Analytics and compliance | Nainovate',
    description: 'Dashboards per team, plain-language questions over your own data, and scheduled watchlists for compliance and quality, with a full audit trail.',
  },
};

export default function Page() {
  return <IntelligencePageClient />;
}
