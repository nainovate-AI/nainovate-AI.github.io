import { Metadata } from 'next';
import AIEngineeringToolsClient from '@/components/pages/AIEngineeringToolsClient';

const DESCRIPTION =
  'GenX is the workbench for AI engineers: documents, tables and syncs; agents and pipelines; Playground, test suites and evaluations; models, fine-tuning, usage and cost.';

export const metadata: Metadata = {
  title: 'GenX for AI Engineers',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/ai-engineering-tools' },
  openGraph: {
    title: 'GenX: the workbench for the people who build your agents',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function AIEngineeringToolsPage() {
  return <AIEngineeringToolsClient />;
}
