import { Metadata } from 'next';
import HowWeWorkClient from '@/components/pages/HowWeWorkClient';

const DESCRIPTION =
  'How Nainovate works with you: our engineers build AI agents on your own systems and support them, and your leaders use them in Nia. Or your own engineers build them in GenX, with our help.';

export const metadata: Metadata = {
  title: 'How we work',
  description: DESCRIPTION,
  alternates: { canonical: '/how-we-work' },
  openGraph: {
    title: 'How we work: we build it with you, or your engineers build it',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function HowWeWorkPage() {
  return <HowWeWorkClient />;
}
