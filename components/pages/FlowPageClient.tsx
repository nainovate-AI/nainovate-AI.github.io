'use client';

import {
  Block,
  BookDemoButton,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
  Screen,
  Split,
  Steps,
  TryDemoButton,
} from '@/components/pages/kit/PageKit';

const STEPS = [
  { k: 'A case arrives', d: 'A watchlist raises a signal, a file is uploaded, or a request comes in from a system you connected.' },
  { k: 'AI does the first pass', d: 'The agent reads the documents and data, writes its analysis and scores the case, with the sources it used.' },
  { k: 'A person reviews', d: 'The reviewer sees the analysis, documents, deadline and history on one card, and decides.' },
  { k: 'The decision is recorded', d: 'Who decided, when and on what evidence goes into the audit trail. Any change to data runs only after that approval.' },
];

const BLOCKS = [
  { k: 'Review queues', d: 'Cases ranked by urgency, each with the AI analysis and a confidence score.' },
  { k: 'Approvals', d: 'Actions that change data wait for a person with the right role.' },
  { k: 'Schedules', d: 'Watchlists and checks run on a schedule; no one has to remember to look.' },
  { k: 'Pipelines', d: 'Multi-step processing of documents and data, built in GenX.' },
  { k: 'Background jobs', d: 'Large imports and long runs work in the background, so no screen waits on them.' },
  { k: 'Audit trail', d: 'Every step, answer and approval on record in Trace and audit.' },
];

const EXAMPLES = [
  { k: 'Permit and licence reviews', d: 'AI checks each application for missing items; officers approve.' },
  { k: 'Expense claim reviews', d: 'Claims grouped by reason, with the fix proposed for each.' },
  { k: 'Cold-chain breaches', d: 'Temperature readings above limit, ranked by the stock at risk.' },
  { k: 'Contract review', d: 'Key terms and risks pulled out for the legal or purchase team to confirm.' },
  { k: 'Vendor evaluation', d: 'Quotes compared against your criteria, with the reasoning shown.' },
  { k: 'Supplier quality issues', d: 'A case drafted for the quality team, sent once a lead approves.' },
];

const RELATED = [
  { title: 'Signal chain', d: 'Watchlist, recommendation and workflow, step by step.', href: '/decision-intelligence/signal-chain' },
  { title: 'Trace and audit', d: 'What is recorded for every decision.', href: '/decision-intelligence/trace-audit' },
  { title: 'Agent engine', d: 'How the agents behind a workflow are built.', href: '/platform/core' },
];

export default function FlowPageClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Workflows"
        title="AI does the first pass. Your people make the call."
        lead={
          <p>
            Workflows turn a signal or a pile of files into a review queue. The AI reads, scores and explains each case;
            a person decides, and the decision is recorded.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="How a workflow runs">
        <Split
          visual={
            <Screen
              kind="workflow"
              alt="Review queue of applications, each with an AI analysis score and a Start Review button"
              caption="A review queue in Nia. Illustration with sample data."
            />
          }
        >
          <Steps steps={STEPS} />
        </Split>
      </Block>

      <Block title="Building blocks" side>
        <RuledList rows={BLOCKS} />
      </Block>

      <Block
        title="Examples of review workflows"
        lead="Not templates off a shelf: each one is set up on your own data and rules."
      >
        <RuledGrid rows={EXAMPLES} cols={3} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
