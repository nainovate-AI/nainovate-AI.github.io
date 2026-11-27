'use client';

import {
  Block,
  DeployAndSecurity,
  BookDemoButton,
  ButtonLink,
  LinkRows,
  PageHero,
  RuledList,
  Screen,
  Split,
} from '@/components/pages/kit/PageKit';

const AREAS = [
  {
    k: 'Your data',
    d: 'Each organisation’s data, agents and settings are kept separate. The credentials you give us to reach your systems are encrypted at rest. For stricter needs, run a dedicated single-tenant instance or the whole platform on your own servers.',
  },
  {
    k: 'Who can do what',
    d: 'Every user has a role, and the role decides which screens, agents and data they can use. Today people sign in with platform accounts; single sign-on is on the roadmap.',
  },
  {
    k: 'What the AI may do',
    d: 'Each agent gets only the data and tools it is given. It can read and analyse on its own, but any action that changes data waits for a person with the right role to approve it.',
  },
  {
    k: 'What the AI says',
    d: 'Agent output can pass safety checks before it reaches a person.',
  },
  {
    k: 'What happened, and why',
    d: 'Every answer, action and approval is recorded in Trace and audit, with who asked, what the agent did and who approved it.',
  },
];

const AUDIT = [
  { k: 'Decision log', d: 'Each decision with the recommendation, the evidence and who made the call.' },
  { k: 'Audit trail', d: 'Every answer, action and approval, in order.' },
  { k: 'Which documents and tables each answer used', d: 'The sources behind each answer and recommendation.' },
  { k: 'Access history', d: 'Who viewed what, and when.', tag: 'On the roadmap' },
  { k: 'Retention policies', d: 'How long records are kept, set per workspace.', tag: 'On the roadmap' },
];

const RELATED = [
  { title: 'Trace and audit', d: 'A full trace, opened step by step.', href: '/decision-intelligence/trace-audit' },
  { title: 'Integrations', d: 'How connections and credentials are handled.', href: '/platform/integrations' },
  { title: 'Platform overview', d: 'GenX and Nia on one page.', href: '/platform' },
];

export default function SecurityGovernanceClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Security and governance"
        title="You decide where the data lives, what the AI may do, and who approves it."
        lead={
          <p>
            For security, risk and compliance teams: how Nainovate keeps each organisation’s data separate, limits
            what agents can do, and records every decision so you can answer your own auditors.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/contact">Contact us</ButtonLink>
          </>
        }
      />

      <Block title="How it works, area by area" side>
        <RuledList rows={AREAS} />
      </Block>

      <Block title="Every decision on record" lead="Trace and audit is part of the product, not an export. It is where you answer the question “why did the AI do that?”">
        <Split
          visual={
            <Screen
              kind="trace"
              alt="Trace and audit in Nia: one decision's timeline from signal raised to recommendation to approval by the shift lead, with the evidence kept for it"
              caption="Trace and audit in Nia. Illustration with sample data."
            />
          }
        >
          <RuledList rows={AUDIT} />
        </Split>
      </Block>

      <DeployAndSecurity />

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
