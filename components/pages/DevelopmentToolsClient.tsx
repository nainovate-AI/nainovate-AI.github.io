'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  LinkRows,
  PageHero,
  RuledGrid,
  RuledList,
} from '@/components/pages/kit/PageKit';

const NO_CODE = [
  { k: 'Agent form', d: 'Task, data, tools and model in one form. Rarely needed settings sit under Advanced.' },
  { k: 'Templates', d: 'Save a working agent as a template and start the next one from it.' },
  { k: 'Prompt library', d: 'Keep the prompts that work and reuse them across agents.' },
  { k: 'Pipelines', d: 'Set up multi-step processing of documents and data without writing a service.' },
];

const CODE = [
  { k: 'REST API sources', d: 'Point GenX at any system with a REST API and use it as a data source.' },
  { k: 'MCP servers', d: 'Give agents live tools from MCP servers while they work.' },
  { k: 'Your own models', d: 'Run open models on your own servers, or use leading commercial model providers with our key or yours.' },
  { k: 'Public API and SDKs', d: 'Calling published agents from your own applications.', tag: 'On the roadmap' },
];

const QUALITY = [
  { k: 'Playground', d: 'Run the agent the way Nia calls it and see each step it takes.' },
  { k: 'Test suites', d: 'Expected answers for real questions, including exact-number checks, that you rerun after each change.' },
  { k: 'Evaluations', d: 'Compare models on the same questions before you switch.' },
  { k: 'Activity', d: 'A record of every run, for debugging after the fact.' },
  { k: 'Performance and usage', d: 'Speed, volume and cost per agent and per model.' },
  { k: 'Feedback', d: 'What the people using the agent in Nia say about its answers.' },
];

const RELATED = [
  { title: 'AI engineering tools', d: 'The whole GenX workbench.', href: '/platform/ai-engineering-tools' },
  { title: 'Agent engine', d: 'What goes into an agent and how it goes live.', href: '/platform/core' },
  { title: 'Integrations', d: 'The sources GenX connects to today.', href: '/platform/integrations' },
];

export default function DevelopmentToolsClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Development tools in GenX"
        title="Build in forms. Reach for code only where it helps."
        lead={
          <p>
            Most agents are built entirely in GenX forms, by our engineers or yours. When a system needs a custom
            connection or a live tool, your developers plug it in without leaving the platform.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/platform/integrations">See integrations</ButtonLink>
          </>
        }
      />

      <Block title="No code: forms, templates, pipelines" side>
        <RuledList rows={NO_CODE} />
      </Block>

      <Block title="Code where it helps" side>
        <RuledList rows={CODE} />
      </Block>

      <Block title="Test and debug before you publish" lead="The same checks whether the agent was built in a form or wired up by a developer.">
        <RuledGrid rows={QUALITY} cols={3} />
      </Block>

      <Block title="Related" side>
        <LinkRows links={RELATED} />
      </Block>
    </main>
  );
}
