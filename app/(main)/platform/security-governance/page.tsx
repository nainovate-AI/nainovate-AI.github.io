import { Metadata } from 'next';
import SecurityGovernanceClient from '@/components/pages/SecurityGovernanceClient';

const DESCRIPTION =
  'Tenant isolation per organisation, connection credentials encrypted at rest, role-based access, human approval before any change to data, output safety checks and a full audit trail. SaaS, dedicated, on-premises or local models.';

export const metadata: Metadata = {
  title: 'Security and governance',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/security-governance' },
  openGraph: {
    title: 'Security and governance at Nainovate',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function SecurityGovernancePage() {
  return <SecurityGovernanceClient />;
}
