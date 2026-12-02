'use client';

import { Block, BookDemoButton, LinkRows, NextStep, PageHero, RuledGrid, Steps } from '@/components/pages/kit/PageKit';
import { SecondaryButton } from '@/components/pages/solutions/SolutionKit';

/** The two ways a customer works with Nainovate (owner direction 2026-11-24:
 *  our engineers build for companies without an AI team; GenX for those with one). */
const WAYS = [
  {
    k: 'We build it with you',
    tag: 'Most companies',
    d: 'Our engineers work alongside your team: they learn how a decision is made today, build the agents on your own data in GenX and support them. Your people use them in Nia. No AI team needed on your side.',
  },
  {
    k: 'Your engineers build it',
    tag: 'Teams with their own engineers',
    d: 'License GenX and build, test and publish your own agents. Our engineers help you start and stay on call when you need them.',
  },
];

const STEPS = [
  { k: 'Pick one decision', d: 'The one that costs you most when it is late. Our engineer sits with the people who make it today and maps the data behind it.' },
  { k: 'Build it on your data', d: 'The agents are built in GenX on your own systems and tested on real past cases before anyone relies on them.' },
  { k: 'Your team uses it in Nia', d: 'A working pilot in 2 to 4 weeks, used by your team as a daily brief, alerts and approvals, before you commit further.' },
  { k: 'Run it, or take it over', d: 'We keep it running as a managed service, or your team takes it over in GenX with our support. Then the next decision.' },
];

const MODELS = [
  { k: 'Pilot project', d: 'One decision, built on your data and used by your team, with a clear scope and end.' },
  { k: 'Managed service', d: 'We build, run and improve the agents for you, month by month.' },
  { k: 'Platform licence', d: 'GenX for your engineers and Nia for your teams, with our engineers supporting them.' },
];

const YOURS = [
  { k: 'Your data', d: 'Your systems stay the source of truth.' },
  { k: 'Your decisions', d: 'AI does the first pass; a person with the right role decides, and every decision is on record.' },
  { k: 'Your infrastructure', d: 'Our cloud, your own dedicated instance, or the AI on your own GPUs.' },
];

const LINKS = [
  { title: 'Nia for Decision Makers', d: 'What your leaders use every day.', href: '/platform/nia' },
  { title: 'GenX for AI Engineers', d: 'Where the agents are built and tested.', href: '/platform/ai-engineering-tools' },
  { title: 'Platform overview', d: 'Everything the platform does.', href: '/platform' },
  { title: 'Security and governance', d: 'Isolation, access, approvals and the audit trail.', href: '/platform/security-governance' },
];

export default function HowWeWorkClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="How we work"
        title="We build it with you, or your engineers build it."
        lead={
          <p>
            Most companies know their business, not AI. Our engineers work alongside your team to build AI agents on
            the systems you already run. Your leaders use them in Nia. If you have your own engineers, they can build
            in GenX instead, with our support.
          </p>
        }
        actions={<BookDemoButton />}
      />
      <Block title="Two ways to work with us">
        <RuledGrid rows={WAYS} cols={2} />
      </Block>
      <Block title="How a first project runs" lead="Start with one decision, not a transformation programme." side>
        <Steps steps={STEPS} />
      </Block>
      <Block title="Ways to engage">
        <RuledGrid rows={MODELS} cols={3} />
      </Block>
      <Block title="What stays yours">
        <RuledGrid rows={YOURS} cols={3} />
      </Block>
      <Block title="See the platform">
        <LinkRows links={LINKS} />
      </Block>
      <NextStep
        title="Start with the decision that costs you most."
        lead="Tell us where decisions are late today. We will show you what a first project would look like."
        actions={<SecondaryButton href="/contact/">Contact us</SecondaryButton>}
      />
    </main>
  );
}
