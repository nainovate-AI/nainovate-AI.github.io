import { Metadata } from 'next';
import TraceAuditClient from '@/components/pages/TraceAuditClient';

const DESCRIPTION =
  'Every answer, action and approval recorded: decision log, audit trail and the documents and tables behind each answer. See why the AI did what it did, and who agreed.';

export const metadata: Metadata = {
  title: 'Trace and audit',
  description: DESCRIPTION,
  alternates: { canonical: '/decision-intelligence/trace-audit' },
  openGraph: {
    title: 'Trace and audit',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function TraceAuditPage() {
  return <TraceAuditClient />;
}
