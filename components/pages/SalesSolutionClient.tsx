import mockData from '@/data/marketing/sales.json';
import { TryDemoButton } from './solutions/TryDemoButton';
import { Block, BookDemoButton, ExamplePanel, PageHero, RelatedLinks, SOLUTION_LINKS as L } from './solutions/SolutionKit';

type Row = {
  account: string;
  deal: string;
  stage: string;
  value: string;
  health: number | string | null;
  signals: string;
  rec: string;
};

const BRIEF = [
  'Health 35, down from 42 a month ago',
  'Shipment SH-2104 ran warm at 06:40; pallets on quality hold, replacement going out on truck R-09',
  'Coordinated response with dispatch, quality and finance under way',
  'Three late or warm deliveries this month; store complaints up from 2 to 9 last week',
  'Contract renewal in 5 months; 12 new stores opening next quarter',
];

export default function SalesSolutionClient() {
  const pipeline = mockData.pipeline as Row[];

  return (
    <main className="relative bg-bg">
      <PageHero
        kicker="For sales and account teams"
        title="Know what dispatch and customer service know before you pitch."
        lead={
          <p>
            Nainovate puts renewal risk, open delivery issues and service levels next to every deal, from the same
            signals account managers and customer service see. Each deal gets a suggested next step; the account owner
            decides.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="Every deal, in context." lead="The pipeline of Kestrel Foods, a fictional food distributor, with the service signals behind each account.">
        <ExamplePanel title="Pipeline, this quarter">
          <p className="px-5 pt-4 text-[13px] text-fg-subtle md:hidden">Swipe sideways for every column.</p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] text-left text-[15px]">
              <thead>
                <tr className="border-b border-border text-[13.5px] text-fg-subtle">
                  <th className="px-6 py-3 font-normal">Account and deal</th>
                  <th className="px-6 py-3 font-normal">Stage</th>
                  <th className="px-6 py-3 font-normal text-right whitespace-nowrap">Deal value</th>
                  <th className="px-6 py-3 font-normal">Health</th>
                  <th className="px-6 py-3 font-normal">Signals</th>
                  <th className="px-6 py-3 font-normal">Suggested next step</th>
                </tr>
              </thead>
              <tbody>
                {pipeline.map(r => (
                  <tr key={r.account} className="border-b border-border last:border-0 align-top">
                    <td className="px-6 py-4 min-w-[13rem]">
                      <p className="text-fg-strong">{r.account}</p>
                      <p className="text-[14px] text-fg-subtle">{r.deal}</p>
                    </td>
                    <td className="px-6 py-4 text-fg-mid whitespace-nowrap">{r.stage}</td>
                    <td className="px-6 py-4 text-right tabular-nums text-fg-strong whitespace-nowrap">{r.value}</td>
                    <td className={`px-6 py-4 tabular-nums ${typeof r.health === 'number' && r.health < 40 ? 'text-[var(--signal)]' : 'text-fg-mid'}`}>
                      {typeof r.health === 'number' ? r.health : 'New'}
                    </td>
                    <td className="px-6 py-4 text-fg-mid">{r.signals}</td>
                    <td className="px-6 py-4 text-fg-strong">{r.rec}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </ExamplePanel>
      </Block>

      <Block title="Every meeting starts with the full picture." lead="A briefing before a 10:00 expansion call with Harbour Mart.">
        <ExamplePanel title="Briefing: Harbour Mart expansion call">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-12 p-6 md:p-8">
            <div>
              <p className="text-[14px] text-[var(--signal)]">What changed on the account</p>
              <ul className="mt-3 border-t border-border">
                {BRIEF.map(b => (
                  <li key={b} className="border-b border-border py-3 text-[15px] text-fg-mid">{b}</li>
                ))}
              </ul>
            </div>
            <div>
              <p className="lt-brand-label text-[14px] text-[var(--decision)]">Suggested approach</p>
              <p className="mt-3 text-[18px] leading-relaxed text-fg-strong">
                Hold the expansion pitch until SH-2104 is closed. Open by acknowledging this morning&rsquo;s warm
                delivery, the replacement and what is being done about truck R-14. Ask how the response has felt so far.
                Don&rsquo;t push for a close on this call.
              </p>
            </div>
          </div>
        </ExamplePanel>
      </Block>

      <RelatedLinks title="Teams that share the same accounts" links={[L.customerSuccess, L.customerSupport, L.delivery]} />
    </main>
  );
}
