'use client';

import {
  Block,
  DeployAndSecurity,
  BookDemoButton,
  LinkRows,
  PageHero,
  RuledList,
  Screen,
  TryDemoButton,
} from '@/components/pages/kit/PageKit';

const PRODUCTS = [
  {
    name: 'GenX',
    who: 'For our engineers and yours',
    line: 'The builder. Set up each task, connect its data, build and test the agent, then publish it.',
    items: [
      'Agents, prompts and pipelines',
      'Documents, tables and data syncs',
      'Playground, test suites and evaluations',
      'Fine-tuning, models and usage tracking',
    ],
    href: '/platform/ai-engineering-tools',
    link: 'See GenX',
  },
  {
    name: 'Nia',
    who: 'For the people who make decisions',
    line: 'The workspace. Published agents show up here as a morning brief, dashboards, alerts and approvals.',
    items: [
      'Command Center and dashboards',
      'Ask and search over documents and tables',
      'Watchlists, recommendations and review queues',
      'Coordination across teams, with a full audit trail',
    ],
    href: '/platform/nia',
    link: 'See Nia',
  },
];

const CAPABILITIES = [
  { k: 'Command Center', d: 'A daily brief per role: what changed, what is at risk, what needs a decision today.', href: '/platform/nia' },
  { k: 'Dashboards', d: 'Live views over SQL tables, ERP exports and spreadsheets, per team and per role.', href: '/platform/nia' },
  { k: 'Ask and search', d: 'Plain-language questions across documents and tables, answered with their sources.', href: '/decision-intelligence/ai-agent' },
  { k: 'Watchlists', d: 'Scheduled agents that check your data and raise a signal when something drifts.', href: '/decision-intelligence/signal-chain' },
  { k: 'Recommendations', d: 'A proposed next step for each signal, with the reason and the evidence behind it.', href: '/decision-intelligence/signal-chain' },
  { k: 'Workflows', d: 'Review queues where AI does the first pass and a person makes the call.', href: '/platform/flow' },
  { k: 'Coordination', d: 'Cross-team initiatives with owners, so everyone who must act sees the same problem.', href: '/decision-intelligence/coordination' },
  { k: 'Trace and audit', d: 'Every answer, action and approval recorded: what the AI saw, what it did, who agreed.', href: '/decision-intelligence/trace-audit' },
];

const DEEPER = [
  { title: 'Agent engine', d: 'How an agent is put together: task, data, tools, model.', href: '/platform/core' },
  { title: 'Workflows', d: 'Review queues and approvals with AI doing the first pass.', href: '/platform/flow' },
  { title: 'Search and data', d: 'Documents for search, tables for exact numbers.', href: '/platform/search-data-ai' },
  { title: 'Development tools', d: 'Forms for most work, code where it helps.', href: '/platform/development-tools' },
  { title: 'Integrations', d: 'The databases, files and apps GenX connects to today.', href: '/platform/integrations' },
  { title: 'Security and governance', d: 'Isolation, access, approvals and the audit trail.', href: '/platform/security-governance' },
];

export default function ProductsPageClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Platform overview"
        title="One intelligence platform. Two experiences."
        lead={
          <>
            <p>
              <strong className="font-semibold text-fg-strong">GenX builds intelligence.</strong> The engineering
              environment to build, test, deploy and orchestrate intelligent agents, used by our forward-deployed
              engineers or your own.
            </p>
            <p className="mt-3">
              <strong className="font-semibold text-fg-strong">Nia applies intelligence.</strong> The decision
              experience for leaders to understand business signals, make informed decisions and coordinate action.
            </p>
          </>
        }
        actions={
          <>
            <BookDemoButton />
            <TryDemoButton />
          </>
        }
        points={['SaaS, dedicated or AI on your GPUs', 'English, Hindi, Telugu, Arabic', 'Every decision audited']}
      />

      <section aria-label="The Nia workspace" className="pb-20 md:pb-28">
        <div className="mx-auto max-w-container-wide px-4 sm:px-6 md:px-8">
          <Screen
            kind="command-center"
            alt="The Nia Command Center: a daily summary, priority actions and watchlist highlights"
            caption="Nia, the workspace decision makers use each morning. Illustration with sample data."
          />
        </div>
      </section>

      <Block title="Who uses what" lead="Builders work in GenX, decision makers in Nia: two experiences on the same agents and the same audit trail.">
        <div className="grid gap-12 lg:grid-cols-2">
          {PRODUCTS.map(p => (
            <div key={p.name} className="border-t border-border pt-6">
              <p className="text-[14.5px] text-fg-subtle">{p.who}</p>
              <h3 className="mt-2 font-display text-[32px] font-semibold tracking-[-0.02em] text-fg-strong">{p.name}</h3>
              <p className="mt-3 text-[17px] leading-relaxed text-fg-mid">{p.line}</p>
              <ul className="mt-6 divide-y divide-border border-y border-border">
                {p.items.map(i => (
                  <li key={i} className="py-3 text-[15px] text-fg-mid">{i}</li>
                ))}
              </ul>
              <a href={p.href} className="mt-4 inline-flex py-2 text-[15px] font-medium text-fg-strong underline underline-offset-4 decoration-border-strong hover:decoration-fg-strong">
                {p.link}
              </a>
            </div>
          ))}
        </div>
      </Block>

      <Block
        title="Eight capabilities in Nia"
        lead="Each works on its own. Together they take a signal from your data to a recorded decision."
        side
      >
        <RuledList rows={CAPABILITIES} />
      </Block>

      <DeployAndSecurity />

      <Block title="Go deeper" side>
        <LinkRows links={DEEPER} />
      </Block>
    </main>
  );
}
