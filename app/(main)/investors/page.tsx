import { Metadata } from 'next';
import Link from 'next/link';
import { Block, PageHero, RuledList } from '@/components/pages/solutions/SolutionKit';

const DESCRIPTION =
  'Every organisation has data and dashboards; few turn them into timely, accountable decisions. Nainovate is the decision layer for that gap.';

export const metadata: Metadata = {
  title: 'Investors',
  description: DESCRIPTION,
  alternates: { canonical: '/investors' },
  openGraph: {
    title: 'Investors | Nainovate',
    description: DESCRIPTION,
    images: ['/images/og-home.jpg'],
  },
};

const WHY = [
  { k: 'More than an agent builder', d: 'GenX builds intelligence and Nia applies it, so Nainovate covers the whole path: from engineering intelligence to applying it in an organisation’s decisions.' },
  { k: 'A platform, not a project', d: 'One product set up per customer. A new sector is configuration and data, not a rebuild.' },
  { k: 'Built and running', d: 'GenX for the people who build agents, Nia for the people who decide. Both live today.' },
  { k: 'Sovereign by design', d: 'SaaS, a dedicated instance, or the AI running on the customer’s own GPUs. We can sell where AI must run on local hardware.' },
];

/** Moved off the home page so the home page speaks to buyers and stays short on a phone. */
export default function InvestorsPage() {
  return (
    <main className="relative bg-bg">
      <PageHero
        kicker="Investors"
        title="The decision layer every organisation will need."
        lead={
          <p>
            Every organisation already has data and dashboards. Few can turn them into timely, accountable
            decisions. That gap is our market.
          </p>
        }
        actions={
          <>
            <Link
              href="/contact/?interest=investor"
              className="inline-flex justify-center rounded-full bg-brand-fill px-7 py-3.5 text-[15px] font-semibold text-brand-fg hover:bg-brand-fill-hover transition-colors"
            >
              Request the investor deck
            </Link>
            <Link
              href="/teams/"
              className="inline-flex justify-center rounded-full border border-border-strong px-7 py-3.5 text-[15px] font-medium text-fg-strong hover:bg-surface-hover transition-colors"
            >
              Meet the team
            </Link>
          </>
        }
      />
      <Block title="Why Nainovate">
        <RuledList items={WHY} />
      </Block>
    </main>
  );
}
