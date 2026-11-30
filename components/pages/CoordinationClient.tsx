'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  IllustrativeNote,
  NextStep,
  PageHero,
  Screen,
} from '@/components/pages/kit/PageKit';

const INITIATIVES = [
  {
    id: 'INIT-2104',
    title: 'Recover shipment SH-2104 for Harbour Mart',
    trigger: 'Watchlist WAT-014 raised a signal on truck R-14',
    teams: ['Operations and dispatch', 'Quality', 'Account management', 'Finance'],
    status: 'Active',
    progress: 85,
    milestones: [
      { d: '06:40', e: 'Watchlist WAT-014 flags R-14 at 9 °C on SH-2104' },
      { d: '06:52', e: 'Priya S. approves the re-route to North DC and the hold' },
      { d: '07:05', e: 'Meera K. tells Harbour Mart and offers a same-day replacement' },
      { d: '10:15', e: 'Quality releases 31 pallets and writes off 7' },
      { d: '12:40', e: 'Replacement delivered on truck R-09' },
      { d: '16:30', e: 'Finance approves credit note CN-0912' },
    ],
  },
  {
    id: 'INIT-2062',
    title: 'Harbour Mart new-store rollout',
    trigger: '12 new stores opening next quarter, and a capacity check that shows a gap',
    teams: ['Operations and dispatch', 'Account management', 'Sales'],
    status: 'Active',
    progress: 40,
    milestones: [
      { d: 'Last week', e: 'Operations flags North DC short of truck slots for the new routes' },
      { d: 'Monday', e: 'Account manager confirms store opening dates with Harbour Mart' },
      { d: 'Today', e: 'Sales agrees to hold the expansion pitch until SH-2104 is closed' },
    ],
  },
  {
    id: 'INIT-2041',
    title: 'Harbour Mart contract renewal',
    trigger: 'Renewal in 5 months, with three late or warm deliveries this month',
    teams: ['Account management', 'Sales', 'Finance'],
    status: 'Watching',
    progress: 15,
    milestones: [
      { d: 'Last week', e: 'Account manager logs a renewal-risk note' },
      { d: 'Today', e: 'Sales books a quarterly review with Harbour Mart’s buying head' },
    ],
  },
];

const BEFORE = [
  'Each team works the same customer in its own system',
  'Dispatch fixes a late delivery; the account manager hears about it from the customer',
  'Sales pitches an expansion to a customer still upset about a warm delivery',
  'A repeat truck fault comes out at the monthly review',
];

const AFTER = [
  'One initiative per problem, with an owner in each team',
  'The account manager sees the problem as soon as the signal is raised',
  'Sales sees renewal risk before the next pitch',
  'A repeat fault shows up when it happens, not at the review',
];

export default function CoordinationClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Coordination Center"
        title="When one team spots a problem, every team that must act sees it."
        lead={
          <p>
            Operations, quality, account management and finance act on the same signal. The Coordination Center
            turns a problem into one initiative with owners, milestones and progress, linked to the signal, watchlist
            or account it came from.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/decision-intelligence">See the whole loop</ButtonLink>
          </>
        }
      />

      <section aria-label="The Coordination Center" className="pb-20 md:pb-28">
        <div className="mx-auto max-w-container-wide px-4 sm:px-6 md:px-8">
          <Screen
            kind="coordination"
            alt="Coordination Center listing active initiatives across functions with progress and health"
            caption="The Coordination Center in Nia. Illustration with sample data."
          />
        </div>
      </section>

      <Block title="Every initiative starts with a signal" lead="Three initiatives around Harbour Mart, a fictional supermarket chain, including the one SH-2104 opened.">
        <ul className="border-t border-border">
          {INITIATIVES.map(it => (
            <li key={it.id} className="grid gap-8 border-b border-border py-10 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
              <div className="min-w-0">
                <p className="font-mono text-[13.5px] text-fg-subtle">{it.id}</p>
                <h3 className="mt-2 font-display text-[22px] font-semibold text-fg-strong">{it.title}</h3>
                <p className="mt-2 text-[15px] text-fg-mid">Started by: {it.trigger}</p>
                <div className="mt-5 flex items-center gap-4">
                  <span className="text-[14px] text-fg-strong">{it.status}</span>
                  <div className="h-1 w-40 rounded-full bg-border">
                    <div className="h-1 rounded-full bg-brand" style={{ width: `${it.progress}%` }} />
                  </div>
                  <span className="text-[14px] tabular-nums text-fg-subtle">{it.progress}%</span>
                </div>
                <p className="mt-5 text-[14.5px] text-fg-mid">{it.teams.join(', ')}</p>
              </div>
              <ol className="min-w-0 border-t border-border lg:border-t-0">
                {it.milestones.map(m => (
                  <li key={m.d + m.e} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-border py-3 text-[15px] last:border-b-0">
                    <span className="tabular-nums text-fg-subtle">{m.d}</span>
                    <span className="text-fg-mid">{m.e}</span>
                  </li>
                ))}
              </ol>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <IllustrativeNote />
        </div>
      </Block>

      <Block title="The warm truck is the symptom. The initiative is the fix.">
        <div className="grid gap-12 lg:grid-cols-2">
          <div className="border-t border-border pt-6">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">Without a shared view</h3>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {BEFORE.map(l => (
                <li key={l} className="py-3 text-[15.5px] text-fg-mid">{l}</li>
              ))}
            </ul>
          </div>
          <div className="border-t border-border pt-6">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">With the Coordination Center</h3>
            <ul className="mt-5 divide-y divide-border border-y border-border">
              {AFTER.map(l => (
                <li key={l} className="py-3 text-[15.5px] text-fg-strong">{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </Block>

      <NextStep
        title="That is the whole loop."
        lead="From one signal to four teams working the same problem, with every step on record."
        actions={
          <>
            <ButtonLink href="/decision-intelligence" solid>Back to the overview</ButtonLink>
            <ButtonLink href="/decision-intelligence/trace-audit">See the trace</ButtonLink>
          </>
        }
      />
    </main>
  );
}
