import { Metadata } from 'next';
import CoordinationClient from '@/components/pages/CoordinationClient';

const DESCRIPTION =
  'When one team spots a problem, every team that must act sees it: cross-team initiatives with owners, milestones and progress, linked to the signal that started them.';

export const metadata: Metadata = {
  title: 'Coordination Center',
  description: DESCRIPTION,
  alternates: { canonical: '/decision-intelligence/coordination' },
  openGraph: {
    title: 'Coordination Center',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function CoordinationPage() {
  return <CoordinationClient />;
}
