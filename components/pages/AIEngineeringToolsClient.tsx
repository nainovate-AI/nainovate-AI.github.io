'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
  Split,
  Steps,
} from '@/components/pages/kit/PageKit';

/** GenX menu as it is in the product today: Data, Build, Test, Monitor, Resources. */
const MENU = [
  { k: 'Data', d: 'Documents for search, tables for exact numbers, and syncs that keep both fresh from your databases and apps.' },
  { k: 'Build', d: 'Agents, each with one task, and Pipelines for multi-step processing of documents and data.' },
  { k: 'Test', d: 'Playground, test suites and evaluations, so an agent is proven before anyone relies on it.' },
  { k: 'Monitor', d: 'Activity for every run, performance, usage and cost, and feedback from the people using each agent.' },
  { k: 'Resources', d: 'Models, embedding models, knowledge stores, connections and the prompt library.' },
];

const TESTING = [
  { k: 'Try it in the Playground', d: 'Ask the agent questions exactly as Nia will, including dry runs of watchlists, recommendations and dashboards.' },
  { k: 'Write test suites', d: 'Real questions with the answer you expect, including exact-number checks, tagged by severity and kept with their history.' },
  { k: 'Run evaluations', d: 'Score the agent across models side by side and get a clear verdict before you switch or publish.' },
];

const MODELS = [
  { k: 'Commercial models', d: 'Leading commercial model providers. Use our key or bring your own.' },
  { k: 'Open models on your GPUs', d: 'Run open models on your own GPUs through worker nodes, so no model provider sees your data.' },
  { k: 'Fine-tuning', d: 'Teach a model your domain from your own examples when prompting is not enough.' },
  { k: 'Usage and cost', d: 'See what each agent and model uses and what it costs.' },
];

const RELATED = [
  { title: 'Agent engine', d: 'What goes into an agent and how it goes live.', href: '/platform/core' },
  { title: 'Development tools', d: 'Forms for most work, code where it helps.', href: '/platform/development-tools' },
  { title: 'Search and data', d: 'How documents and tables are prepared for agents.', href: '/platform/search-data-ai' },
  { title: 'Security and governance', d: 'Isolation, access, approvals and audit.', href: '/platform/security-governance' },
];

export default function AIEngineeringToolsClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="GenX: build intelligence"
        title="The workbench for the people who build your agents."
        lead={
          <p>
            GenX is where our engineers or yours prepare data, build agents, test them and watch them run.
            When an agent is ready, they publish it to Nia for the people who decide.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/platform/core">How an agent is built</ButtonLink>
          </>
        }
        points={['Your choice of model', 'Tests before publish', 'Usage and cost per agent']}
      />

      <Block title="Everything in five places" lead="The GenX menu follows the work: data first, then build, test and monitor." side>
        <RuledList rows={MENU} />
      </Block>

      <Block title="Proven before it is published">
        <Split
          visual={
            <div className="border-t border-border pt-6 lg:border-0 lg:pt-0">
              <p className="text-[17px] leading-relaxed text-fg-mid">
                An agent that guesses is worse than no agent. GenX puts testing on the path to publish, so you can show
                that an agent answers real questions correctly before your people rely on it.
              </p>
            </div>
          }
        >
          <Steps steps={TESTING} />
        </Split>
      </Block>

      <Block title="Models: your choice, your control" lead="Pick the model per agent and change it later without rebuilding the agent.">
        <RuledGrid rows={MODELS} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
