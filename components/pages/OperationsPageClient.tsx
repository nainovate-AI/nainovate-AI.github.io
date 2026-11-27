import data from '@/data/marketing/operations.json';
import { PillarPage, type PillarContent } from './solutions/PillarPage';
import { SOLUTION_LINKS as L } from './solutions/SolutionKit';

export default function OperationsPageClient() {
  const content: PillarContent = { ...data, related: [L.engagement, L.intelligence, L.customerSuccess] };
  return <PillarPage c={content} />;
}
