import { Metadata } from 'next';
import ProductsPageClient from '@/components/pages/ProductsPageClient';
import JsonLd from '@/components/seo/JsonLd';

const DESCRIPTION =
  'Nainovate is the enterprise AI decision platform. GenX builds intelligence: AI engineers build, test and publish agents. Nia puts that intelligence into decisions: command center, dashboards, watchlists and approvals. SaaS, dedicated, on-premises or local models.';

export const metadata: Metadata = {
  title: 'Platform overview: GenX and Nia',
  description: DESCRIPTION,
  alternates: { canonical: '/platform' },
  openGraph: {
    title: 'Nainovate: build in GenX, decide in Nia',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function ProductsPage() {
  const platformSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Nainovate platform',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web, on-premises',
    description: DESCRIPTION,
    featureList: [
      'Command Center',
      'Dashboards',
      'Ask and search',
      'Watchlists',
      'Recommendations',
      'Workflow and review queues',
      'Coordination center',
      'Trace and audit',
    ],
  };

  return (
    <>
      <JsonLd data={platformSchema} />
      <ProductsPageClient />
    </>
  );
}
