import data from '@/data/marketing/intelligence.json';
import { PillarPage, type PillarContent } from './solutions/PillarPage';
import { SOLUTION_LINKS as L } from './solutions/SolutionKit';

export default function IntelligencePageClient() {
  const content: PillarContent = { ...data, related: [L.engagement, L.operations, L.delivery] };
  return <PillarPage c={content} />;
}
