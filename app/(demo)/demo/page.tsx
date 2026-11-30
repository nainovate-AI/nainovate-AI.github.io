import type { Metadata } from 'next';
import DemoChooserClient from '@/components/pages/DemoChooserClient';

export const metadata: Metadata = {
  title: 'Choose a demo | Nainovate',
  description: 'Pick a lens to explore: Public Sector Operations or Nia for enterprises.',
  robots: { index: false, follow: false },
};

export default function DemoPage() {
  return <DemoChooserClient />;
}
