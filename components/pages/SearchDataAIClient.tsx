'use client';

import {
  Block,
  BookDemoButton,
  LinkRows,
  PageHero,
  RuledList,
  Screen,
  Split,
  TryDemoButton,
} from '@/components/pages/kit/PageKit';

const KINDS = [
  {
    name: 'Documents',
    line: 'For questions whose answer is written down somewhere.',
    items: [
      'PDF, Word, text, Markdown and HTML',
      'Indexed so agents can search them by meaning',
      'Answers quote the passage they came from',
    ],
  },
  {
    name: 'Tables',
    line: 'For questions whose answer is a number.',
    items: [
      'Excel, CSV, ERP exports and database tables',
      'Agents query them in SQL for exact figures',
      'Large tables import in the background',
    ],
  },
];

const ASK = [
  { k: 'One question box', d: 'Ask across documents and tables at once, in plain language.' },
  { k: 'Sources with every answer', d: 'Each answer shows where it came from, so people can check it.' },
  { k: 'Follow-ups keep context', d: 'Ask the next question without repeating the first.' },
  { k: 'Four languages', d: 'Ask and get answers in English, Hindi, Telugu or Arabic.' },
  { k: 'Only what you may see', d: 'Role-based access applies to search too, and each organisation’s data is kept separate.' },
  { k: 'On the record', d: 'Questions and answers are kept in the audit trail with the data each one used.' },
];

const RELATED = [
  { title: 'Integrations', d: 'Every source GenX connects to today.', href: '/platform/integrations' },
  { title: 'Ask and search in practice', d: 'A worked example: questions answered with sources.', href: '/decision-intelligence/ai-agent' },
  { title: 'AI engineering tools', d: 'Where documents and tables are prepared.', href: '/platform/ai-engineering-tools' },
];

export default function SearchDataAIClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Search and data"
        title="Ask your documents and your numbers the same question."
        lead={
          <p>
            Nainovate keeps two kinds of data, each handled the right way: documents are searched for what they say,
            tables are queried for exact figures. People ask in plain language and get answers with their sources.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
      />

      <Block title="Two kinds of data, two methods" lead="Searching a spreadsheet by meaning gives you a guess. Querying it gives you the number.">
        <div className="grid gap-12 lg:grid-cols-2">
          {KINDS.map(k => (
            <div key={k.name} className="border-t border-border pt-6">
              <h3 className="font-display text-[28px] font-semibold tracking-[-0.02em] text-fg-strong">{k.name}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-mid">{k.line}</p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {k.items.map(i => (
                  <li key={i} className="py-3 text-[15px] text-fg-mid">{i}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Block>

      <Block title="Ask and search in Nia">
        <Split
          visual={
            <Screen
              kind="ask"
              alt="Ask in Nia: a question about late deliveries answered with its sources, a follow-up about waiting orders, and the box to ask the next question"
              caption="Ask in Nia. Illustration with sample data."
            />
          }
        >
          <RuledList rows={ASK} />
        </Split>
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
