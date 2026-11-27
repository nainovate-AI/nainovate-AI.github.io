'use client';

import JsonLd from '@/components/seo/JsonLd';
import { PlatformTour } from '@/components/home/PlatformTour';
import {
  Block,
  BookDemoButton,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
  Screen,
  TryDemoButton,
} from '@/components/pages/kit/PageKit';

const niaSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'Nia',
  applicationCategory: 'BusinessApplication',
  operatingSystem: 'Web',
  description:
    'Nia is the Nainovate workspace for decision makers: Command Center, dashboards, ask and search, watchlists, recommendations, review queues, coordination and a full audit trail.',
  url: 'https://www.nainovate.ai/platform/nia',
  featureList: [
    'Command Center',
    'Dashboards',
    'Ask and search',
    'Watchlists',
    'Recommendations',
    'Workflow and review queues',
    'Coordination center',
    'Trace and audit',
    'English, Hindi, Telugu and Arabic',
  ],
};

const PEOPLE = [
  { k: 'Operations heads', d: 'Output, stock and delays across sites, asked in plain language.' },
  { k: 'Finance leads', d: 'Cash and payments at risk, ranked, with the next step ready to approve.' },
  { k: 'Service leads', d: 'Late or failed deliveries, with the customers affected and a reply ready to send.' },
  { k: 'Regional managers', d: 'Every issue in their region, each traced to its site and data.' },
];

const TRUST = [
  { k: 'Nothing changes without a person', d: 'Agents read and analyse on their own. Any action that changes data waits for someone with the right role to approve it.' },
  { k: 'Every decision on record', d: 'Answers, actions and approvals are kept in Trace and audit: what the AI saw, what it did, and who agreed.' },
  { k: 'Each role sees its own screens', d: 'Role-based access decides which dashboards, agents and data each person can use.' },
  { k: 'In their own language', d: 'Answers in English, Hindi, Telugu and Arabic.' },
];

const RELATED = [
  { title: 'GenX, where agents are built', d: 'Where the agents behind Nia are built and tested.', href: '/platform/ai-engineering-tools' },
  { title: 'Signal chain', d: 'How a watchlist signal becomes an approved action.', href: '/decision-intelligence/signal-chain' },
  { title: 'Security and governance', d: 'Isolation, access, approvals and audit.', href: '/platform/security-governance' },
];

export default function NiaPageClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <JsonLd data={niaSchema} />

      <PageHero
        kicker="Nia: put intelligence into decisions"
        title="The workspace where your people make the decisions."
        lead={
          <p>
            Nia puts the agents our engineers or yours build in GenX in front of the people who decide: a morning brief, live
            dashboards, alerts with a recommended next step, and a record of every decision.
          </p>
        }
        actions={
          <>
            <TryDemoButton solid />
            <BookDemoButton outline />
          </>
        }
        points={['English, Hindi, Telugu, Arabic', 'Approval before any change', 'Every decision audited']}
      />

      <section aria-label="The Command Center" className="pb-20 md:pb-28">
        <div className="mx-auto max-w-container-wide px-4 sm:px-6 md:px-8">
          <Screen
            kind="command-center"
            alt="The Nia Command Center: a morning brief, counts of signals raised, decided and value protected, and a list of signals each with an action to approve"
            caption="The Command Center each morning: a written brief, the signals that need a decision, and the action ready to approve. Illustration with sample data."
          />
        </div>
      </section>

      <Block title="Who works in Nia" lead="The same workspace, set up per role and per sector.">
        <RuledGrid rows={PEOPLE} />
      </Block>

      <PlatformTour />

      <Block title="Built so people stay in charge" side>
        <RuledList rows={TRUST} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
