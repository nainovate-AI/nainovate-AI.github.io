/**
 * Home page copy. Every claim here is one the product backs today: no
 * certifications we don't hold, no customer names (stories stay anonymous
 * until each customer agrees), no metrics we can't show a source for.
 * Screens are from the Nia demo workspace, which carries fictional data.
 */

export const BOOK_DEMO = 'https://calendly.com/naveen-nainovate/30min';

export type Story = {
  sector: string;
  title: string;
  who: string;
  before: string;
  after: string;
  image?: string;
  alt?: string;
};

export const STORIES: Story[] = [
  {
    sector: 'Manufacturing',
    title: 'A packaging plant that sees a line slowing before the shift ends',
    who: 'Plant manager and shift leads, consumer packaging plant',
    before: 'Output gaps showed up in the next morning’s report, a full shift too late to recover.',
    after: 'The slowest line is flagged within the hour, with its likely cause, while the shift can still recover.',
  },
  {
    sector: 'Logistics',
    title: 'A cold-chain distributor that catches a warm truck while it can still be saved',
    who: 'Operations head, temperature-controlled distribution',
    before: 'Temperature logs were checked at delivery, after the stock was already lost.',
    after: 'A warm truck is flagged within minutes, with a re-route to the nearest depot ready to approve.',
  },
  {
    sector: 'Healthcare',
    title: 'A diagnostics network that clears its report backlog by noon',
    who: 'Lab operations lead, multi-city diagnostics chain',
    before: 'Late reports were found when patients called to ask for them.',
    after: 'Samples at risk of missing their promised time are flagged each morning, and work moves between labs before the delay.',
  },
  {
    sector: 'Financial services',
    title: 'A lender that spots repayment stress weeks earlier',
    who: 'Credit risk and collections teams, retail lender',
    before: 'Missed payments were the first warning anyone saw.',
    after: 'Accounts under stress are flagged weeks sooner, each with a suggested next step and an owner.',
  },
  {
    sector: 'Retail',
    title: 'A store chain that fixes stock-outs before the shelf is empty',
    who: 'Category and supply teams, regional retail chain',
    before: 'Empty shelves were reported by store staff, days after sales were lost.',
    after: 'Stores heading for a stock-out are flagged early, with a reorder or transfer ready to approve.',
  },
  {
    sector: 'Public services',
    title: 'Permit reviews with the first pass already done',
    who: 'Reviewing officers, city licensing office',
    before: 'Each application was read end to end before anyone knew what was missing.',
    after: 'The first pass on every file is done before an officer opens it. Officers review, decide and leave a recorded trail.',
  },
];

export const DEPLOYMENTS = [
  { name: 'SaaS', line: 'Hosted by us. Each organisation is kept separate from every other.' },
  { name: 'Dedicated', line: 'Your own single-tenant instance, in the region you choose.' },
  { name: 'AI on your own GPUs', line: 'The AI runs on your own GPUs through our worker nodes. The platform itself is hosted by Nainovate.' },
  { name: 'Your choice of model', line: 'Open models on your own GPUs, or leading commercial models with our key or yours.' },
];

export const SECURITY_TODAY = [
  { k: 'Data isolation', d: 'Each organisation’s data kept separate' },
  { k: 'Role-based access', d: 'Per screen and per agent' },
  { k: 'Full audit trail', d: 'Every answer, action and approval recorded' },
  { k: 'Encrypted credentials', d: 'Connection secrets encrypted at rest' },
  { k: 'Human in the loop', d: 'Changes to data wait for approval' },
  { k: 'Output guardrails', d: 'Checks on what agents say and do' },
];

export const SECURITY_ROADMAP = ['Customer-managed encryption keys', 'Single sign-on (SAML / OIDC)'];
