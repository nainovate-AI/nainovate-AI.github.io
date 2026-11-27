import { Metadata } from 'next';
import EngagementPageClient from '@/components/pages/EngagementPageClient';

export const metadata: Metadata = {
  title: 'Customer and citizen service',
  description: 'Sourced answers from your documents and records, first-pass review of applications, and escalations every team can see. A person approves every change; every step is recorded.',
  alternates: { canonical: '/solutions/engagement' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Customer and citizen service | Nainovate',
    description: 'Sourced answers from your documents and records, first-pass review of applications, and escalations every team can see. A person approves every change; every step is recorded.',
  },
};

export default function Page() {
  return <EngagementPageClient />;
}
