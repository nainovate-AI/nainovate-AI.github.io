import { Metadata } from 'next';
import AIAgentClient from '@/components/pages/AIAgentClient';

const DESCRIPTION =
  'The AI agent answers from documents, records and policies, with sources, and hands off to a person when it cannot. Anything that changes data waits for approval.';

export const metadata: Metadata = {
  title: 'Ask and search: the AI agent',
  description: DESCRIPTION,
  alternates: { canonical: '/decision-intelligence/ai-agent' },
  openGraph: {
    title: 'Ask and search: the AI agent',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function AIAgentPage() {
  return <AIAgentClient />;
}
