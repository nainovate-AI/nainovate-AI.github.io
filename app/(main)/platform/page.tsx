import { Metadata } from 'next';
import ProductsPageClient from '@/components/pages/ProductsPageClient';
import JsonLd from '@/components/seo/JsonLd';

const DESCRIPTION =
  'Nainovate, the Enterprise AI Decision Platform: one intelligence platform, two experiences. GenX: the engineering environment to build, test, deploy and orchestrate intelligent agents. Nia: the decision experience for leaders to understand business signals, make informed decisions and coordinate action. SaaS, a dedicated instance, or AI on your own GPUs.';

export const metadata: Metadata = {
  title: 'Platform overview: GenX and Nia',
  description: DESCRIPTION,
  alternates: { canonical: '/platform' },
  openGraph: {
    title: 'Nainovate: one intelligence platform, two experiences',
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
    operatingSystem: 'Web',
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
