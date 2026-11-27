import { Metadata } from 'next';
import ContactPageClient from '@/components/pages/ContactPageClient';

const DESCRIPTION =
  'Contact Nainovate for a demo, pricing, a partnership or the investor deck, or book a 30-minute demo directly. Nainovate Technologies, HITEC City, Hyderabad.';

export const metadata: Metadata = {
  title: 'Contact',
  description: DESCRIPTION,
  keywords: 'contact Nainovate, AI platform demo, Nainovate pricing, Hyderabad AI company',
  alternates: { canonical: '/contact' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Contact Nainovate',
    description: DESCRIPTION,
  },
};

export default function ContactPage() {
  return <ContactPageClient />;
}
