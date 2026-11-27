import { Metadata } from 'next';
import IntegrationsClient from '@/components/pages/IntegrationsClient';

const DESCRIPTION =
  'Connect PostgreSQL, MySQL, SQL Server, MongoDB, Excel and CSV, documents, Google Drive, SharePoint, S3, help-desk and issue-tracking tools, any REST API and MCP servers. Credentials encrypted at rest; writes wait for approval.';

export const metadata: Metadata = {
  title: 'Integrations',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/integrations' },
  openGraph: {
    title: 'Integrations: connect the systems you already run',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function IntegrationsPage() {
  return <IntegrationsClient />;
}
