import { Metadata } from 'next';
import OperationsPageClient from '@/components/pages/OperationsPageClient';

export const metadata: Metadata = {
  title: 'Internal operations',
  description: 'Agents that read documents, screen applications, check requests and search company knowledge. Your people review and approve; every step is recorded.',
  alternates: { canonical: '/solutions/operations' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Internal operations | Nainovate',
    description: 'Agents that read documents, screen applications, check requests and search company knowledge. Your people review and approve; every step is recorded.',
  },
};

export default function Page() {
  return <OperationsPageClient />;
}
