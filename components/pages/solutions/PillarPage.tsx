import JsonLd from '@/components/seo/JsonLd';
import { Block, BookDemoButton, PageHero, RelatedLinks, RuledList, SecondaryButton, Steps } from './SolutionKit';
import { UseCaseTabs, type UseCase } from './UseCaseTabs';

export type PillarContent = {
  schemaName: string;
  kicker: string;
  title: string;
  lead: string;
  useCasesTitle: string;
  useCasesLead: string;
  useCases: UseCase[];
  stepsTitle: string;
  steps: { k: string; d: string }[];
  related: { label: string; href: string; d: string }[];
};

/** Guarantees that hold on every use case; kept to what the product does today. */
const ALWAYS = [
  { k: 'A person approves changes', d: 'Agents can read and analyse on their own. Anything that changes a record waits for someone with the right role to approve it.' },
  { k: 'Every step on record', d: 'Trace and audit keeps what the agent saw, what it answered or proposed, and who approved it.' },
  { k: 'Your data stays separate', d: 'Each organisation is isolated, connection credentials are encrypted at rest, and access follows each person’s role.' },
  { k: 'Runs where you need it', d: 'SaaS, a dedicated instance, on-premises, or open models on your own servers. Leading commercial models with our key or yours.' },
  { k: 'In your people’s language', d: 'Answers in English, Hindi, Telugu and Arabic.' },
];

export function PillarPage({ c }: { c: PillarContent }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: c.schemaName,
    description: c.lead,
    provider: { '@type': 'Organization', name: 'Nainovate' },
  };

  return (
    <main className="relative bg-bg">
      <JsonLd data={schema} />
      <PageHero
        kicker={c.kicker}
        title={c.title}
        lead={c.lead}
        actions={
          <>
            <BookDemoButton />
            <SecondaryButton href="#use-cases">See the use cases</SecondaryButton>
          </>
        }
      />

      <Block id="use-cases" title={c.useCasesTitle} lead={c.useCasesLead}>
        <UseCaseTabs cases={c.useCases} label={c.useCasesTitle} />
      </Block>

      <Block title={c.stepsTitle}>
        <div className="max-w-4xl">
          <Steps steps={c.steps} />
        </div>
      </Block>

      <Block title="What holds on every use case" lead="The same platform runs each one, with the same controls.">
        <RuledList items={ALWAYS} />
      </Block>

      <RelatedLinks title="Other solutions" links={c.related} />
    </main>
  );
}
