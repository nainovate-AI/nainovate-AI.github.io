'use client';

import JsonLd from '@/components/seo/JsonLd';
import {
  Block,
  BookDemoButton,
  IllustrativeNote,
  PageHero,
  RuledList,
  Steps,
  TryDemoButton,
} from '@/components/pages/kit/PageKit';

// The same six steps as the home page ("Keep your systems. Add the layer that decides.").
const LOOP = [
  {
    k: 'Watch',
    d: (
      <>
        Watchlists check your data on a schedule and raise a signal when something drifts.{' '}
        <a href="/decision-intelligence/signal-chain" className="text-fg-strong underline underline-offset-4 decoration-border-strong hover:decoration-fg-strong">Follow a signal</a>
      </>
    ),
  },
  { k: 'Rank', d: 'Each signal is ranked by what it puts at risk, for whom and by when.' },
  { k: 'Recommend', d: 'Every signal comes with a recommended next step and the evidence behind it.' },
  {
    k: 'Approve and act',
    d: 'A person approves the recommendation. Only then do the workflow steps that change data run.',
  },
  {
    k: 'Coordinate',
    d: (
      <>
        When several teams must act, the Coordination Center opens one initiative with owners and progress for each.{' '}
        <a href="/decision-intelligence/coordination" className="text-fg-strong underline underline-offset-4 decoration-border-strong hover:decoration-fg-strong">See coordination</a>
      </>
    ),
  },
  {
    k: 'Record',
    d: (
      <>
        Every answer, action and approval goes into Trace and audit: what the AI saw, what it did, who agreed.{' '}
        <a href="/decision-intelligence/trace-audit" className="text-fg-strong underline underline-offset-4 decoration-border-strong hover:decoration-fg-strong">Open a trace</a>
      </>
    ),
  },
];

const PEOPLE = [
  { k: 'Dispatch lead', d: 'Signals from the fleet and warehouses, each with a recommended next step and the evidence, waiting for approval.' },
  { k: 'Quality and finance', d: 'Holds to test, write-offs to confirm and credit notes to approve, with the readings behind each one.' },
  { k: 'Account managers', d: 'One view of the customer, so they hear about a problem before the customer does and can explain it.' },
  { k: 'Engineers', d: 'Our engineers, or yours, build and test the agents in GenX, and check how they behave in Trace and audit.' },
];

export default function DecisionIntelligenceClient() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'Decision intelligence with Nia',
    description:
      'How Nia takes a signal from your data to a recorded decision: ask, watchlists, recommendations, approval, coordination and trace and audit.',
  };

  return (
    <main className="relative bg-bg overflow-hidden">
      <JsonLd data={schema} />

      <PageHero
        kicker="Decision intelligence"
        title="From signal to decision, with the reasoning on record."
        lead={
          <p>
            Nia notices what changed in your data, proposes the next step and waits for a person to approve it. Every
            step is recorded, so anyone can see why a decision was made. This section follows one example through
            the loop.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="The decision loop" lead="Six steps, the same in every sector." side>
        <Steps steps={LOOP} />
        <p className="mt-8 text-[16px] leading-relaxed text-fg-mid">
          Alongside the loop, people ask questions in plain language and get answers with their sources.{' '}
          <a href="/decision-intelligence/ai-agent" className="text-fg-strong underline underline-offset-4 decoration-border-strong hover:decoration-fg-strong">See Ask in practice</a>
        </p>
      </Block>

      <Block title="One example: a warm truck that concerns four teams">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="border-t border-border pt-6">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">Without a shared loop</h3>
            <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-fg-mid">
              <p>
                At 06:40, refrigerated truck R-14 is on the Harbour Mart route with 38 pallets of dairy and frozen
                desserts (shipment SH-2104). Its temperature has crept to 9 °C against a limit of 5 °C.
              </p>
              <p>
                Four teams care: dispatch, who must decide where the truck goes; quality, who must decide what is
                safe to sell; the account manager for Harbour Mart, the largest customer; and finance, who will issue
                any credit note. Each works in a different system, and each finds out at a different time.
              </p>
            </div>
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">With Nia</h3>
            <div className="mt-4 space-y-4 text-[16px] leading-relaxed text-fg-mid">
              <p>
                A temperature watchlist raises a signal on SH-2104, and a recommendation proposes re-routing R-14 to
                North DC, 25 minutes away, and holding the pallets for testing. It also notes two earlier warm
                readings on the same truck last month.
              </p>
              <p>
                The dispatch lead approves at 06:52. Quality tests the pallets, the account manager tells Harbour
                Mart before the stores notice, finance prepares the credit note, and one initiative in the
                Coordination Center keeps all four teams on the same page. The whole chain is in Trace and audit.
              </p>
            </div>
          </div>
        </div>
        <div className="mt-8">
          <IllustrativeNote />
        </div>
      </Block>

      <Block title="The right screen for each person" side>
        <RuledList rows={PEOPLE} />
      </Block>
    </main>
  );
}
