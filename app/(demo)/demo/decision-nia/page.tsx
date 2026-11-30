import type { Metadata } from 'next';
import { Suspense } from 'react';
import WorkspaceHub from '@/components/workspace/WorkspaceHub';

export const metadata: Metadata = {
  title: 'Enterprise demo | Nainovate',
  description: 'Explore the Nia workspace demo: Command Center, Ask, Dashboard, and Trace and audit across Account management, Customer service, Sales, and Operations at a fictional food distributor.',
  robots: { index: false, follow: false },
};

export default function DecisionNiaDemoPage() {
  return (
    <Suspense fallback={null}>
      <WorkspaceHub />
    </Suspense>
  );
}
