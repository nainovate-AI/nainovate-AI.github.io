import data from '@/data/marketing/engagement.json';
import { PillarPage, type PillarContent } from './solutions/PillarPage';
import { SOLUTION_LINKS as L } from './solutions/SolutionKit';

export default function EngagementPageClient() {
  const content: PillarContent = { ...data, related: [L.customerSupport, L.intelligence, L.operations] };
  return <PillarPage c={content} />;
}
