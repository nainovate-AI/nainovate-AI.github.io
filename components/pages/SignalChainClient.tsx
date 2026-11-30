'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  IllustrativeNote,
  NextStep,
  PageHero,
  RuledList,
  Screen,
} from '@/components/pages/kit/PageKit';

const CHAIN = [
  { step: 'Watchlist', id: 'WAT-014', title: 'Truck R-14 running warm on SH-2104' },
  { step: 'Recommendation', id: 'REC-221', title: 'Re-route R-14 to North DC and hold the pallets' },
  { step: 'Workflow', id: 'Re-route', title: 'Swap to R-09, quality hold, tell Harbour Mart' },
];

const SIGNALS = [
  { label: 'Cargo at 9 °C against a 5 °C limit', value: '0.42' },
  { label: 'Above the limit for 20 minutes and rising', value: '0.28' },
  { label: '38 pallets of dairy and frozen desserts on board', value: '0.18' },
  { label: 'Two earlier warm readings on R-14 last month', value: '0.12' },
];

const WORKFLOW = [
  { action: 'Re-route R-14 to North DC, 25 minutes away', target: 'Fleet telematics' },
  { action: 'Put the 38 pallets of SH-2104 on quality hold for testing', target: 'Warehouse system' },
  { action: 'Assign truck R-09 to a same-day replacement delivery', target: 'Dispatch plan' },
  { action: 'Tell Meera K., Harbour Mart’s account manager', target: 'Email' },
  { action: 'Post the hold in the dispatch and quality channel', target: 'Team chat' },
  { action: 'Book R-14 in for a refrigeration check (MT-338)', target: 'Maintenance log' },
];

export default function SignalChainClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Signals, recommendations and workflows"
        title="Watch. Recommend. A person approves. Then act."
        lead={
          <p>
            Watchlists check your data on a schedule and raise a signal when something drifts. A recommendation
            proposes the next step with its evidence. Once a person approves, the workflow runs, and every step stays
            linked to the signal that started it.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/decision-intelligence/trace-audit">See the trace</ButtonLink>
          </>
        }
      />

      <Block title="One shipment, three steps" lead="Following SH-2104 from the overview: a warm truck that turns out to be a pattern.">
        <ol className="grid border-t border-border md:grid-cols-3">
          {CHAIN.map((n, i) => (
            <li
              key={n.id}
              className={`border-b border-border py-6 md:border-b-0 md:py-8 ${i > 0 ? 'md:border-l md:pl-8' : ''} md:pr-8`}
            >
              <p className="text-[14px] text-fg-subtle">
                {i + 1}. {n.step} <span className="font-mono">{n.id}</span>
              </p>
              <p className="mt-2 font-display text-[22px] font-semibold text-fg-strong">{n.title}</p>
            </li>
          ))}
        </ol>
        <div className="mt-8">
          <IllustrativeNote />
        </div>
      </Block>

      <Block title="1. The watchlist raises a signal" side>
        <RuledList
          rows={[
            { k: 'What it watches', d: 'Cargo temperature from fleet telematics for every refrigerated truck on the road, checked every 5 minutes.' },
            { k: 'When it fires', d: 'A chilled load above its limit for more than 15 minutes. At 06:40 it fires on shipment SH-2104.' },
            {
              k: 'Why it fired',
              d: (
                <div className="divide-y divide-border border-y border-border">
                  {SIGNALS.map(s => (
                    <div key={s.label} className="flex justify-between gap-6 py-2.5 text-[15px]">
                      <span>{s.label}</span>
                      <span className="tabular-nums text-fg-strong">{s.value}</span>
                    </div>
                  ))}
                  <p className="pt-3 text-[14px] text-fg-subtle">Each signal’s weight in the watchlist’s score.</p>
                </div>
              ),
            },
          ]}
        />
      </Block>

      <Block title="2. A recommendation, waiting for approval" side>
        <RuledList
          rows={[
            {
              k: 'Proposed step',
              d: 'Re-route R-14 to North DC, hold the pallets for testing, send truck R-09 with a same-day replacement, tell Harbour Mart’s account manager, and book R-14 for a refrigeration check.',
            },
            {
              k: 'Evidence',
              d: (
                <span>
                  Linked to watchlist <span className="font-mono">WAT-014</span> and shipment{' '}
                  <span className="font-mono">SH-2104</span>, with the telematics readings each signal came from.
                </span>
              ),
            },
            {
              k: 'Approval',
              d: 'Priya S., the dispatch lead, reviews it and approves at 06:52. Nothing in the workflow runs before that, because every step changes data in another system.',
            },
          ]}
        />
      </Block>

      <Block title="3. The workflow runs" lead="After approval, each step runs in the system it belongs to and is written to the trace with its result.">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16 items-start">
          <ol className="border-t border-border">
            {WORKFLOW.map((w, i) => (
              <li key={w.action} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-border py-4 sm:grid-cols-[2rem_1fr_10rem]">
                <span className="tabular-nums text-fg-subtle">{i + 1}</span>
                <span className="text-[15.5px] text-fg-strong">{w.action}</span>
                <span className="col-start-2 text-[14px] text-fg-subtle sm:col-start-auto sm:text-right">{w.target}</span>
              </li>
            ))}
          </ol>
          <Screen
            kind="recommendations"
            alt="Recommendations list grouped by critical, high and medium severity, each with an owner"
            caption={'Recommendations in Nia, each with an owner. Illustration with sample data.'}
          />
        </div>
      </Block>

      <NextStep
        title="Every step can be explained."
        lead="Open the trace for SH-2104: the signals, the evidence, the approval and each step that ran."
        actions={
          <>
            <ButtonLink href="/decision-intelligence/trace-audit" solid>Open the trace</ButtonLink>
            <ButtonLink href="/decision-intelligence">Back to the overview</ButtonLink>
          </>
        }
      />
    </main>
  );
}
