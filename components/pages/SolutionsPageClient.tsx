import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { TryDemoButton } from './solutions/TryDemoButton';
import { STORIES } from '@/components/home/content';
import { Block, BookDemoButton, PageHero, RuledList, SOLUTION_LINKS as L } from './solutions/SolutionKit';

const BY_TEAM = [
  L.customerSuccess,
  L.customerSupport,
  L.sales,
  L.delivery,
];
const BY_WORK = [L.engagement, L.intelligence, L.operations];

export default function SolutionsPageClient() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Nainovate solutions',
    description: 'How different teams use the Nainovate decision platform on their own data.',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [...BY_TEAM, ...BY_WORK].map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name: s.label, description: s.d },
      })),
    },
  };

  return (
    <main className="relative bg-bg">
      <JsonLd data={schema} />

      <PageHero
        kicker="Solutions"
        title="One decision platform, set up around each team’s work."
        lead={
          <p>
            Every solution here is the same Nainovate platform, connected to your own data and set up for the
            decisions one team makes every day. Find your team below, or book a demo and bring the decision that
            costs you most when it is late.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="By team" lead="For teams that share the same customers and need to see the same signals.">
        <RuledList items={BY_TEAM.map(s => ({ k: s.label, d: s.d, href: s.href }))} />
      </Block>

      <Block title="By kind of work" lead="For work that looks alike in any industry: answering, checking, reviewing and watching.">
        <RuledList items={BY_WORK.map(s => ({ k: s.label, d: s.d, href: s.href }))} />
      </Block>

      <Block title="By sector" lead="How organisations in each sector can use it. The examples are illustrative.">
        <RuledList items={STORIES.map(s => ({ k: s.sector, d: s.title, href: '/#sectors' }))} />
        <p className="mt-8 text-[15px] text-fg-mid">
          Read the before-and-after for each one on the{' '}
          <Link href="/#sectors" className="text-fg-strong underline underline-offset-4 hover:text-brand">home page</Link>.
        </p>
      </Block>
    </main>
  );
}
