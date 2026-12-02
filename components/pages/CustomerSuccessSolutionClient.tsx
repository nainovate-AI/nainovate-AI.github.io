import type { ReactNode } from 'react';
import mockData from '@/data/marketing/customer-success.json';
import { TryDemoButton } from './solutions/TryDemoButton';
import { Block, BookDemoButton, ExamplePanel, PageHero, RelatedLinks, SOLUTION_LINKS as L, Steps } from './solutions/SolutionKit';

type Watchlist = { name: string; hits: number; top: string };

const SIGNALS = [
  { text: 'Shipment SH-2104 ran warm at 06:40 today: truck R-14 at 9 °C', strong: true },
  { text: 'Watchlist “Three late or warm deliveries in a month” raised today', strong: true },
  { text: 'Coordinated response INIT-2104 open with dispatch, quality and finance', strong: true },
  { text: 'Two late deliveries earlier this month', strong: false },
  { text: 'Store complaints up from 2 to 9 last week', strong: false },
];

const NEXT = [
  '07:05 Call Harbour Mart’s supply head about SH-2104',
  '12:40 Confirm the replacement delivery on truck R-09',
  '17:00 Send a summary with credit note CN-0912 to Harbour Mart’s buying head',
];

const DAY = [
  { k: 'Start with the morning brief', d: 'The Command Center lists the key accounts whose deliveries, complaints or orders changed overnight, and why.' },
  { k: 'Open the account', d: 'Deliveries, complaints, credit notes, order trend and renewal date on one screen, with the trend behind the score.' },
  { k: 'Act on the recommendation', d: 'Each account at risk comes with a suggested next step and the evidence for it. Accept, assign or close it; nothing runs without approval.' },
  { k: 'Bring in the other teams', d: 'When dispatch, quality or finance must act, the Coordination Center gives each team its part and shows progress to everyone.' },
];

export default function CustomerSuccessSolutionClient() {
  const healthTrend = mockData.healthTrend as number[];
  const watchlists = mockData.watchlists as Watchlist[];

  return (
    <main className="relative bg-bg">
      <PageHero
        kicker="For account management teams"
        title="See a key account slip the day it happens, not at the next review."
        lead={
          <p>
            Nainovate brings deliveries, complaints, orders and renewal dates together on each account. Watchlists
            raise the accounts at risk, recommendations suggest the next step, and your account managers decide.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="One account, every signal, one screen." lead="What an account manager at Kestrel Foods, a fictional food distributor, sees when they open an account at risk.">
        <ExamplePanel title="Account view: Harbour Mart">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 p-6 md:p-8 border-b border-border">
            <Fact label="Account" value="Harbour Mart, 60 stores" />
            <Fact label="Health score" value={<>35 <span className="text-[14px] font-normal text-fg-subtle">/ 100, was 42</span></>} />
            <Fact label="Annual sales" value="₹42 crore" />
            <Fact label="Contract renewal" value="In 5 months" />
          </div>
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 p-6 md:p-8">
            <div>
              <p className="text-[14px] text-[var(--signal)]">Active signals</p>
              <ul className="mt-3 border-t border-border">
                {SIGNALS.map(s => (
                  <li key={s.text} className={`border-b border-border py-3 text-[15px] ${s.strong ? 'text-fg-strong' : 'text-fg-mid'}`}>{s.text}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-[14px] text-[var(--decision)]">Next actions, approved by the account manager</p>
              <ul className="mt-3 border-t border-border">
                {NEXT.map(n => (
                  <li key={n} className="border-b border-border py-3 text-[15px] text-fg-strong">{n}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="p-6 md:p-8 border-t border-border">
            <p className="text-[14px] text-fg-subtle">Health score, last 30 days</p>
            <div className="mt-5 flex gap-1 items-end h-32" aria-hidden>
              {healthTrend.map((v, i) => (
                <div key={i} className={`flex-1 min-w-0 rounded-t-sm ${i >= healthTrend.length - 7 ? 'bg-amber-400/80' : 'bg-indigo-400/60'}`} style={{ height: `${v}%` }} />
              ))}
            </div>
            <div className="mt-3 flex justify-between text-[13px] text-fg-subtle tabular-nums">
              <span>30 days ago</span>
              <span>Today</span>
            </div>
          </div>
        </ExamplePanel>
      </Block>

      <Block
        title="Watchlists that matter to renewal."
        lead="Each watchlist runs on a schedule over your own data. You choose the rules; these are typical ones."
      >
        <ExamplePanel title="Account management watchlists">
          <p className="px-5 pt-4 text-[13px] text-fg-subtle md:hidden">Swipe sideways for every column.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-border text-[13.5px] text-fg-subtle">
                  <th className="px-6 py-3 font-normal">Watchlist</th>
                  <th className="px-6 py-3 font-normal text-right">Accounts raised</th>
                  <th className="px-6 py-3 font-normal">Top account</th>
                </tr>
              </thead>
              <tbody>
                {watchlists.map(w => (
                  <tr key={w.name} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-fg-strong">{w.name}</td>
                    <td className="px-6 py-4 text-right tabular-nums text-fg-mid">{w.hits}</td>
                    <td className="px-6 py-4 text-fg-mid">{w.top}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ExamplePanel>
      </Block>

      <Block title="An account manager’s day with Nia">
        <div className="max-w-4xl">
          <Steps steps={DAY} />
        </div>
      </Block>

      <RelatedLinks title="Teams that share the same accounts" links={[L.customerSupport, L.sales, L.delivery]} />
    </main>
  );
}

function Fact({ label, value }: { label: string; value: ReactNode }) {
  return (
    <div>
      <p className="text-[13.5px] text-fg-subtle">{label}</p>
      <p className="mt-1.5 font-display text-[20px] font-semibold text-fg-strong">{value}</p>
    </div>
  );
}
