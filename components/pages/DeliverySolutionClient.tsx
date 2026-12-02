import mockData from '@/data/marketing/delivery.json';
import { TryDemoButton } from './solutions/TryDemoButton';
import { BeforeAfter, Block, BookDemoButton, ExamplePanel, PageHero, RelatedLinks, SOLUTION_LINKS as L } from './solutions/SolutionKit';

type RescueRow = { d: string; e: string };
type Project = { p: string; m: string; s: string; h: string; c: string };

export default function DeliverySolutionClient() {
  const rescueTimeline = mockData.rescueTimeline as RescueRow[];
  const portfolio = mockData.portfolio as Project[];

  return (
    <main className="relative bg-bg">
      <PageHero
        kicker="For operations and dispatch teams"
        title="See a route or rollout slipping while there is still time to fix it."
        lead={
          <p>
            Nainovate watches trucks, warehouse capacity and staff rosters on every route and rollout. When the
            signals line up, it raises the risk, drafts a recovery plan for the operations head to approve, and brings
            customer service and account management into the same response.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block
        title="A new-store rollout at risk, three weeks out."
        lead="Kestrel Foods, a fictional food distributor, starts deliveries to Harbour Mart’s 12 new stores next quarter. The first six stores open in three weeks."
      >
        <div className="max-w-5xl">
          <BeforeAfter
            before="A truck-slot gap at North DC, a driver roster at 112% and a worried account manager sit in three different systems. The gap surfaces at the monthly review, a week too late."
            after="Three weeks out, a watchlist sees all three signals together. A recovery plan is drafted, the operations head approves it, and Harbour Mart agrees the delivery slots before the first store opens."
          />
        </div>
        <div className="mt-12">
          <ExamplePanel title="Recovery plan, step by step">
            <ol>
              {rescueTimeline.map((row, i) => (
                <li key={i} className="grid grid-cols-[4.5rem_1fr] md:grid-cols-[6rem_1fr] gap-4 border-b border-border last:border-0 px-5 md:px-6 py-4">
                  <span className="text-[14px] text-fg-subtle tabular-nums">{row.d}</span>
                  <span className="text-[15px] leading-relaxed text-fg-strong">{row.e}</span>
                </li>
              ))}
            </ol>
          </ExamplePanel>
        </div>
      </Block>

      <Block title="Every route and rollout on one dashboard." lead="Health comes from the signals on each plan, not from a status someone typed in on Friday.">
        <ExamplePanel title="Operations portfolio">
          <p className="px-5 pt-4 text-[13px] text-fg-subtle md:hidden">Swipe sideways for every column.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-border text-[13.5px] text-fg-subtle">
                  <th className="px-6 py-3 font-normal">Route or rollout</th>
                  <th className="px-6 py-3 font-normal">Next milestone</th>
                  <th className="px-6 py-3 font-normal">Due</th>
                  <th className="px-6 py-3 font-normal">Health</th>
                  <th className="px-6 py-3 font-normal">Why</th>
                </tr>
              </thead>
              <tbody>
                {portfolio.map(x => (
                  <tr key={x.p} className="border-b border-border last:border-0">
                    <td className="px-6 py-4 text-fg-strong min-w-[11rem]">{x.p}</td>
                    <td className="px-6 py-4 text-fg-mid">{x.m}</td>
                    <td className="px-6 py-4 text-fg-mid tabular-nums whitespace-nowrap">{x.s}</td>
                    <td className={`px-6 py-4 whitespace-nowrap ${x.h === 'At risk' ? 'text-[var(--signal)]' : 'text-fg-mid'}`}>{x.h}</td>
                    <td className="px-6 py-4 text-fg-mid">{x.c}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ExamplePanel>
      </Block>

      <RelatedLinks title="Teams that share the same accounts" links={[L.customerSuccess, L.customerSupport, L.sales]} />
    </main>
  );
}
