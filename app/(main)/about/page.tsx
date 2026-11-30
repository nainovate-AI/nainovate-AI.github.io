import { Metadata } from 'next';
import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Block, BookDemoButton, PageHero, RuledList, SecondaryButton } from '@/components/pages/solutions/SolutionKit';

const DESCRIPTION =
  'Nainovate Technologies builds the AI decision layer that sits on top of the systems organisations already run, built by our engineers with you or by your own engineers: GenX to build agents, Nia for decision makers. Based in HITEC City, Hyderabad.';

export const metadata: Metadata = {
  title: 'About',
  description: DESCRIPTION,
  keywords: 'about Nainovate, AI decision platform, GenX, Nia, Hyderabad AI company, HITEC City',
  alternates: { canonical: '/about' },
  openGraph: {
    images: ['/images/og-home.jpg'],
    title: 'About Nainovate',
    description: DESCRIPTION,
  },
};

const PRODUCTS = [
  {
    k: 'GenX',
    d: 'Build intelligence. The engineering environment to build, test, deploy and orchestrate intelligent agents, used by our engineers with you or by your own engineers. Connect data sources, build agents, watchlists and dashboards, test them on real data and publish them to a team.',
    href: '/platform/',
  },
  {
    k: 'Nia',
    d: 'Apply intelligence. The decision experience for leaders to understand business signals, make informed decisions and coordinate action: Command Center, dashboards, Ask and search, watchlists, recommendations, review queues, coordination, and a full trace and audit of every decision.',
    href: '/platform/nia/',
  },
];

const SECTORS = [
  { k: 'Manufacturing', d: 'A packaging line slowing before shift end, flagged while there is still time to act.' },
  { k: 'Logistics', d: 'Cold-chain temperature alerts ranked, with the next step recommended and approved by a person.' },
  { k: 'Healthcare', d: 'A report backlog spotted early, with the branches and tests behind it.' },
  { k: 'Financial services', d: 'Signs of repayment stress picked up before an account falls behind.' },
  { k: 'Retail', d: 'Stock-outs seen coming before the shelf is empty.' },
  { k: 'Public services', d: 'Permit reviews with the first pass already done, and an officer making every decision.' },
];

const PRINCIPLES = [
  { k: 'People decide', d: 'AI reads, analyses and suggests. Anything that changes data waits for a person to approve it, and every step is recorded.' },
  { k: 'Your data stays yours', d: 'Each organisation is kept separate. Run it as SaaS, on a dedicated instance, on-premises, or with open models on your own servers.' },
  { k: 'Start with one decision', d: 'We begin with the decision that costs most when it is late, prove it on your data, then grow team by team.' },
  { k: 'One platform, not a project', d: 'Every organisation runs the same product, set up around their own data, people and language.' },
  { k: 'In your people’s language', d: 'Answers in English, Hindi, Telugu and Arabic.' },
];

const TIMELINE = [
  { year: '2023', title: 'Founded', body: 'Started in Hyderabad to research and build the Nainovate platform, starting with GenX.' },
  { year: '2024', title: 'Tested with early pilot users', body: 'Finished GenX and tested it in pilots in several industries, shaping the product around real feedback.' },
  {
    year: '2025',
    title: 'Partners and new markets',
    body: 'Signed a memorandum of understanding with a strategic partner in Oman and began delivery work with partners in Oman.',
  },
];

const PARTNERS = [
  { k: 'NVIDIA', d: 'Inception programme member' },
  { k: 'Al Tomouh IT', d: 'Strategic partner in Oman' },
];

export default function AboutPage() {
  const aboutSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    mainEntity: {
      '@type': 'Organization',
      name: 'Nainovate Technologies',
      foundingDate: '2023',
      description: DESCRIPTION,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'HITEC City, Cyberabad',
        addressLocality: 'Hyderabad',
        addressRegion: 'Telangana',
        addressCountry: 'IN',
      },
      knowsAbout: ['Artificial Intelligence', 'Decision intelligence', 'AI agents', 'Enterprise software'],
      memberOf: [{ '@type': 'ProgramMembership', programName: 'NVIDIA Inception Program' }],
      partner: PARTNERS.filter(p => p.k !== 'NVIDIA').map(p => ({ '@type': 'Organization', name: p.k })),
    },
  };

  return (
    <main className="relative bg-bg">
      <JsonLd data={aboutSchema} />

      <PageHero
        kicker="About Nainovate"
        title="We build the AI decision layer for organisations that already have the data."
        lead={
          <>
            <p>
              Most organisations have systems, data and dashboards. Few can turn them into timely, accountable
              decisions. Nainovate sits on top of the systems they already run: it finds what needs attention,
              recommends the next step, and records every decision their people make.
            </p>
            <p className="mt-4">Nainovate Technologies is based in HITEC City, Hyderabad.</p>
          </>
        }
        actions={
          <>
            <BookDemoButton />
            <SecondaryButton href="/teams/">Meet the team</SecondaryButton>
          </>
        }
      />

      <Block title="One intelligence platform. Two experiences." lead="GenX builds intelligence. Nia applies intelligence. Both are live today.">
        <RuledList items={PRODUCTS} />
      </Block>

      <Block title="Where we work" lead="The same platform, set up around each organisation’s own data, people and language. The examples are illustrative.">
        <RuledList items={SECTORS} />
      </Block>

      <Block title="What we believe">
        <RuledList items={PRINCIPLES} />
      </Block>

      <Block title="Our story so far">
        <ol className="border-t border-border">
          {TIMELINE.map(t => (
            <li key={t.year} className="grid gap-3 sm:grid-cols-[8rem_1fr] border-b border-border py-8">
              <span className="font-display text-[28px] font-semibold tabular-nums text-fg-subtle">{t.year}</span>
              <div>
                <p className="font-display text-[22px] font-semibold text-fg-strong">{t.title}</p>
                <p className="mt-2 max-w-3xl text-[16px] leading-relaxed text-fg-mid">{t.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>

      <Block title="Partners" lead="The programmes and companies we work with.">
        <div id="partners" className="scroll-mt-24">
          <RuledList items={PARTNERS} />
        </div>
      </Block>

      <section className="py-16 md:py-20 border-t border-border">
        <Container size="wide">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.4fr] items-start">
            <h2 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-fg-strong">Talk to us</h2>
            <p className="text-[16px] leading-relaxed text-fg-mid">
              For a demo, a partnership or the investor deck, use the{' '}
              <Link href="/contact/" className="text-fg-strong underline underline-offset-4 hover:text-brand">contact form</Link>{' '}
              or write to{' '}
              <a href="mailto:info@nainovate.ai" className="text-fg-strong underline underline-offset-4 hover:text-brand">info@nainovate.ai</a>.
              To see who builds Nainovate, <Link href="/teams/" className="text-fg-strong underline underline-offset-4 hover:text-brand">meet the team</Link>.
            </p>
          </div>
        </Container>
      </section>
    </main>
  );
}
