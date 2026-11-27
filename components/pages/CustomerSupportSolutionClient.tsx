import mockData from '@/data/marketing/customer-support.json';
import { TryDemoButton } from './solutions/TryDemoButton';
import { Block, BookDemoButton, ExamplePanel, PageHero, RelatedLinks, RuledList, SOLUTION_LINKS as L } from './solutions/SolutionKit';

type TimelineRow = { t: string; who: string; what: string };
type Role = { who: string; surface: string };

export default function CustomerSupportSolutionClient() {
  const timeline = mockData.timeline as TimelineRow[];
  const roles = mockData.roles as Role[];

  return (
    <main className="relative bg-bg">
      <PageHero
        kicker="For customer service teams"
        title="Answer the customer, and tell every team that needs to know."
        lead={
          <p>
            Nainovate reads from your customer service desk, delivery records and policies. Agents get the order’s
            status, the matching policy and a draft reply with sources, and a person sends it. Leads see repeat
            complaints and root causes. Dispatch, quality and account managers hear about problems the same morning.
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
        title="One warm delivery, from first call to root cause."
        lead="A morning at the customer service desk of a fictional food distributor. The agent drafts and suggests; people approve and send."
      >
        <ExamplePanel title="Shipment SH-2104, step by step">
          <ol>
            {timeline.map((row, i) => (
              <li key={i} className="grid grid-cols-[5.5rem_1fr] md:grid-cols-[7rem_14rem_1fr] gap-x-4 gap-y-1 border-b border-border last:border-0 px-5 md:px-6 py-5">
                <span className="text-[14px] text-fg-subtle tabular-nums">{row.t}</span>
                <span className="text-[15px] font-medium text-fg-strong">{row.who}</span>
                <span className="col-start-2 md:col-start-auto text-[15px] leading-relaxed text-fg-mid">{row.what}</span>
              </li>
            ))}
          </ol>
        </ExamplePanel>
      </Block>

      <Block title="What each role sees" lead="Everyone works from the same calls, deliveries and signals, each with the view their job needs.">
        <RuledList items={roles.map(r => ({ k: r.who, d: r.surface }))} />
      </Block>

      <RelatedLinks title="Teams that share the same accounts" links={[L.customerSuccess, L.sales, L.engagement]} />
    </main>
  );
}
