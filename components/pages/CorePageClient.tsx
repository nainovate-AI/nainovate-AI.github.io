'use client';

import JsonLd from '@/components/seo/JsonLd';
import {
  Block,
  BookDemoButton,
  ButtonLink,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
  Steps,
} from '@/components/pages/kit/PageKit';

const coreSchema = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: 'GenX agent engine',
  applicationCategory: 'DeveloperApplication',
  operatingSystem: 'Web',
  description:
    'Where our engineers or yours build agents in GenX: one task per agent, with its data, tools, model and prompt, tested before it is published to Nia.',
  url: 'https://www.nainovate.ai/platform/core',
};

const PARTS = [
  { k: 'Task', d: 'The one job the agent does, such as "answer stock questions" or "check each permit file". One task, one agent, so every answer has a clear owner.' },
  { k: 'Data', d: 'Documents it may search, tables it may query for exact numbers, and the syncs that keep both up to date.' },
  { k: 'Tools', d: 'What it may do beyond answering. Reads can run on their own; anything that changes data waits for a person to approve it.' },
  { k: 'Model', d: 'Leading commercial models, with our key or yours, or open models on your own servers.' },
  { k: 'Prompt', d: 'The instructions, kept in the prompt library so good prompts are reused rather than rewritten.' },
];

const STEPS = [
  { k: 'Define the task', d: 'An analyst writes down the decision the agent supports and who will use it. It stays a draft until it is ready.' },
  { k: 'Connect the data', d: 'Upload files or connect a database or app. Spreadsheets become tables; documents are indexed for search.' },
  { k: 'Build the agent', d: 'Pick the data, tools and model in one form. Extra settings sit under Advanced, out of the way.' },
  { k: 'Test it', d: 'Try it in the Playground as Nia will call it, then run test suites and evaluations with expected answers.' },
  { k: 'Publish to Nia', d: 'Once it passes, publish it. It appears in Nia for the roles you chose, and every answer it gives is recorded.' },
];

const EXAMPLES = [
  { k: 'Stock and orders analyst', d: 'Answers questions about stock and orders from your own databases and spreadsheets.' },
  { k: 'Policy answers', d: 'Answers from your manuals and procedures, with the source, and hands off to a person when unsure.' },
  { k: 'Review assistant', d: 'Does the first pass on applications or claims and scores each one for a reviewer.' },
  { k: 'Watchlist agent', d: 'Runs on a schedule, checks a table you choose and raises a signal when something drifts.' },
];

const RELATED = [
  { title: 'AI engineering tools', d: 'Everything else in GenX: data, testing, monitoring, models.', href: '/platform/ai-engineering-tools' },
  { title: 'Development tools', d: 'Forms for most work, code where it helps.', href: '/platform/development-tools' },
  { title: 'Nia for Decision Makers', d: 'Where published agents are used.', href: '/platform/nia' },
];

export default function CorePageClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <JsonLd data={coreSchema} />

      <PageHero
        kicker="Agent engine in GenX"
        title="Build agents that know your business and stay inside your rules."
        lead={
          <p>
            In GenX, our engineers or yours give each agent one task, the data and tools it may use, and a model. They test it
            against real questions, then publish it to Nia for the people who decide.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/platform/ai-engineering-tools">See all of GenX</ButtonLink>
          </>
        }
      />

      <Block title="What goes into an agent" lead="Five parts, set in one form. Change any one of them without rebuilding the rest." side>
        <RuledList rows={PARTS} />
      </Block>

      <Block title="From draft to live" lead="The same five steps for every agent, so nothing reaches your people untested.">
        <div className="max-w-4xl">
          <Steps steps={STEPS} />
        </div>
      </Block>

      <Block title="Agents teams build" lead="Illustrative examples of agents you can build. Each is set up on your own data.">
        <RuledGrid rows={EXAMPLES} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
