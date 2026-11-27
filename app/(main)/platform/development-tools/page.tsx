import { Metadata } from 'next';
import DevelopmentToolsClient from '@/components/pages/DevelopmentToolsClient';

const DESCRIPTION =
  'Build agents in GenX forms, templates and pipelines; connect REST APIs and MCP servers where code helps; test and debug with the Playground, test suites, evaluations and activity logs.';

export const metadata: Metadata = {
  title: 'Development tools',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/development-tools' },
  openGraph: {
    title: 'Development tools in GenX',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function DevelopmentToolsPage() {
  return <DevelopmentToolsClient />;
}
