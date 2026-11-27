import { Metadata } from 'next';
import SearchDataAIClient from '@/components/pages/SearchDataAIClient';

const DESCRIPTION =
  'Ask documents and tables the same question. Documents are searched by meaning, tables are queried in SQL for exact figures, and every answer shows its sources. English, Hindi, Telugu and Arabic.';

export const metadata: Metadata = {
  title: 'Search and data',
  description: DESCRIPTION,
  alternates: { canonical: '/platform/search-data-ai' },
  openGraph: {
    title: 'Search and data: documents and numbers, one question',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

export default function SearchDataAIPage() {
  return <SearchDataAIClient />;
}
