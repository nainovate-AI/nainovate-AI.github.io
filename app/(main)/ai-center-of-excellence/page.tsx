import JsonLd from '@/components/seo/JsonLd';
import { Block, BookDemoButton, PageHero, RuledList, SecondaryButton } from '@/components/pages/solutions/SolutionKit';

const PRINCIPLES = [
  { k: 'Workflows over agents', d: 'Design the end-to-end business workflow first, then decide where an agent helps inside it.' },
  { k: 'The right tool for each task', d: 'A clear rule for when to use an AI model, a rule, a query or a person, so tools are chosen on purpose.' },
  { k: 'Fight “AI slop”', d: 'Every agent is tested on real past cases before anyone relies on it, and reviewed when its data or model changes.' },
  { k: 'Agents as employees', d: 'Each agent has an owner, a defined job, permissions that follow a role, and a record of what it did.' },
  { k: 'One way to orchestrate', d: 'Shared patterns for connecting data, agents and approvals, so the tenth use case is quicker than the first.' },
  { k: 'Trust loops with users', d: 'People approve changes, give feedback on answers, and can see why the AI said what it said.' },
];

const WHAT_YOU_GET = [
  { k: 'Many programmes, one standard', d: 'Run several AI programmes across departments or agencies with the same rules for data, testing and approval.' },
  { k: 'Compliance built in', d: 'Approval before any change, a full audit trail, role-based access and output safety checks are part of the platform, not a later project.' },
  { k: 'People stay in charge', d: 'AI prepares the analysis and the next step. A person decides, and the decision is recorded.' },
  { k: 'A platform to run it on', d: 'GenX is where our engineers, or yours, build, test and publish agents; Nia is where your teams use them. Your CoE governs both.' },
];

const HOW = [
  { k: 'Agree the operating model', d: 'Who owns AI decisions, how use cases are chosen, and which rules every agent must follow.' },
  { k: 'Start with one use case', d: 'Build the first agent with your team in GenX, on your data, using the CoE’s rules from day one.' },
  { k: 'Make it repeatable', d: 'Turn what worked into templates, tests and review steps that the next team can reuse.' },
  { k: 'Hand over and grow', d: 'Your CoE runs the platform and the standards; we support new use cases as they come.' },
];

export default function AICenterOfExcellencePage() {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: 'AI centre of excellence as a service',
    description: 'Governance, orchestration and trust for organisations scaling AI across teams, run on the Nainovate platform.',
    provider: { '@type': 'Organization', name: 'Nainovate' },
  };

  return (
    <main className="relative bg-bg">
      <JsonLd data={schema} />

      <PageHero
        kicker="AI centre of excellence as a service"
        title="Scale AI across teams with one set of rules and one platform."
        lead={
          <p>
            For organisations and government bodies that run more than one AI programme. We help you set up a centre of
            excellence: the operating model, the standards every agent must meet, and the platform to build and run them on.
          </p>
        }
        actions={
          <>
            <BookDemoButton label="Book a call" />
            <SecondaryButton href="#principles">See the six principles</SecondaryButton>
          </>
        }
      />

      <Block title="What a centre of excellence gives you">
        <RuledList items={WHAT_YOU_GET} />
      </Block>

      <Block
        id="principles"
        title="Six principles every agent follows"
        lead="Drawn from public lessons from early agentic AI programmes."
      >
        <RuledList items={PRINCIPLES} />
      </Block>

      <Block title="How we set it up">
        <ol className="max-w-4xl border-t border-border">
          {HOW.map((s, i) => (
            <li key={s.k} className="grid grid-cols-[3rem_1fr] border-b border-border py-7">
              <span className="font-display text-[22px] font-semibold tabular-nums text-fg-subtle">{i + 1}</span>
              <div>
                <p className="font-display text-[21px] font-semibold text-fg-strong">{s.k}</p>
                <p className="mt-2 text-[16px] leading-relaxed text-fg-mid">{s.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Block>
    </main>
  );
}
