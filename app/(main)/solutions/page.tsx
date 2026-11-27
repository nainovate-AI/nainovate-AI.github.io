import { Metadata } from 'next';
import SolutionsPageClient from '@/components/pages/SolutionsPageClient';

export const metadata: Metadata = {
  title: 'Solutions by team and by kind of work',
  description: 'How customer success, support, sales, delivery, operations, service and analytics teams use the Nainovate decision platform on their own data.',
  alternates: { canonical: '/solutions' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'Solutions by team and by kind of work | Nainovate',
    description: 'How customer success, support, sales, delivery, operations, service and analytics teams use the Nainovate decision platform on their own data.',
  },
};

export default function Page() {
  return <SolutionsPageClient />;
}
