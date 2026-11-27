'use client';

import { useState } from 'react';
import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Block, BookDemoButton, RuledList } from '@/components/pages/solutions/SolutionKit';
import { SectionHead } from '@/components/home/SectionHead';
import { DetailPanel, ReportHero, btnSecondary } from '@/components/pages/research/ResearchKit';

// A qualitative guide: stages and lessons described in words, no survey figures.
const STALL_REASONS = [
    { k: 'No one owns the outcome', d: 'The pilot was started out of curiosity, so nobody is accountable for taking it into daily use.' },
    { k: 'The data was never ready', d: 'The demo ran on a clean extract. The live data sits in exports and spreadsheets nobody owns.' },
    { k: 'It is not tied to a decision', d: 'The pilot answers interesting questions, but none that a manager has to act on this week.' },
    { k: 'Governance arrives too late', d: 'Security and compliance see it only at the end, and ask for controls the pilot was never built with.' },
];

const STAGES = [
    {
        level: 1,
        name: 'Experimental',
        summary: 'Scattered pilots, started by enthusiasm.',
        detail: 'Teams try AI tools on their own. Results are shown in demos but rarely used in daily work, and no one is accountable for moving a pilot into production. The next step: pick one decision that costs most when it is late and give it an owner.',
    },
    {
        level: 2,
        name: 'Foundational',
        summary: 'Data, platform and rules start to take shape.',
        detail: 'The organisation knows which data its first use cases need and who owns it, has chosen where AI will run, and has a first set of rules for what AI may do. The next step: connect live data and put one use case in front of the people who will use it.',
    },
    {
        level: 3,
        name: 'Operational',
        summary: 'One or more use cases in daily use.',
        detail: 'A small number of AI use cases run on live data and are used by real teams. A person approves anything that changes data, and decisions are recorded. The next step: measure what changed for the business and reuse the same platform for the next team.',
    },
    {
        level: 4,
        name: 'Optimised',
        summary: 'One platform reused across teams.',
        detail: 'New use cases are configuration on a shared platform, not new projects. Agents are tested before release and their results reviewed over time. The next step: link decisions across functions so one signal reaches every team that must act on it.',
    },
    {
        level: 5,
        name: 'Transformational',
        summary: 'Decisions across functions run through an accountable AI layer.',
        detail: 'Signals, recommendations and approvals flow across operations, finance and customer teams, with a full record of who decided what and on what evidence. The work here is keeping it trusted: reviewing results, retiring what no longer helps and adding what does.',
    },
];

const PILLARS = [
    { name: 'Architecture', key: 'A platform IT and security already approve, reused across use cases.' },
    { name: 'Governance', key: 'Clear rules for what AI may do alone and what a person must approve.' },
    { name: 'Organisation', key: 'Owners for each decision, and people trained to use and overrule AI.' },
    { name: 'Value', key: 'A measure of what changed for the business, agreed before the pilot starts.' },
];

export default function AIImplementationIndexPage() {
    const [selectedStage, setSelectedStage] = useState<number | null>(null);
    const stage = STAGES.find(s => s.level === selectedStage);

    const reportSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "name": "Enterprise AI Implementation Guide",
        "description": "A qualitative guide to why AI pilots stall and how organisations move from pilot to production",
        "publisher": {
            "@type": "Organization",
            "name": "Nainovate"
        }
    };

    return (
        <main className="relative bg-bg min-h-screen">
            <JsonLd data={reportSchema} />

            <ReportHero
                kicker="Enterprise AI implementation guide"
                title="Why many AI pilots never reach production."
                lead={<p>A short guide to how organisations take AI from pilot to production: where they stall, and what the ones that succeed do differently.</p>}
                actions={
                    <>
                        <BookDemoButton />
                        <a href="#stages" className={btnSecondary}>
                            See where companies get stuck
                        </a>
                    </>
                }
            />

            {/* From pilot to production */}
            <section className="py-20 md:py-28 border-t border-border bg-[var(--band)]">
                <Container size="wide">
                    <SectionHead
                        title="From pilot to production"
                        lead="Pilots rarely fail because the model is weak. They stall for reasons that can be seen early."
                    />
                    <div className="mt-12 max-w-4xl">
                        <RuledList items={STALL_REASONS} />
                    </div>
                </Container>
            </section>

            {/* Maturity stages */}
            <Block id="stages" title="Where companies get stuck" lead="Five stages, from first experiments to decisions run through AI across the organisation. Select a stage to read more.">
                <ol className="border-t border-border">
                    {STAGES.map(s => {
                        const active = selectedStage === s.level;
                        return (
                            <li key={s.level} className="border-b border-border">
                                <button
                                    type="button"
                                    onClick={() => setSelectedStage(s.level)}
                                    aria-pressed={active}
                                    className={`grid w-full grid-cols-[2rem_1fr] sm:grid-cols-[3rem_14rem_1fr] items-center gap-x-4 gap-y-2 px-3 py-5 text-left transition-colors hover:bg-surface-hover ${active ? 'bg-bg-elevated' : ''}`}
                                >
                                    <span className="font-display text-[18px] font-semibold tabular-nums text-fg-subtle">{s.level}</span>
                                    <span className="font-display text-[18px] font-semibold text-fg-strong">{s.name}</span>
                                    <span className="col-start-2 sm:col-start-auto text-[15.5px] leading-relaxed text-fg-mid">{s.summary}</span>
                                </button>
                            </li>
                        );
                    })}
                </ol>

                {stage && (
                    <DetailPanel title={`Stage ${stage.level}: ${stage.name}`} action="Talk to us about this stage">
                        {stage.detail}
                    </DetailPanel>
                )}
            </Block>

            {/* Implementation pillars */}
            <Block title="Implementation pillars">
                <ul className="grid gap-x-8 gap-y-10 grid-cols-2 lg:grid-cols-4">
                    {PILLARS.map(pillar => (
                        <li key={pillar.name} className="border-t border-border pt-5">
                            <p className="font-display text-[22px] font-semibold text-fg-strong">{pillar.name}</p>
                            <p className="mt-2 text-[15.5px] leading-relaxed text-fg-mid">{pillar.key}</p>
                        </li>
                    ))}
                </ul>
            </Block>

            {/* Final CTA */}
            <section className="py-20 md:py-28 border-t border-border">
                <Container size="wide">
                    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                        <SectionHead
                            title="Start with one decision."
                            lead="We pilot one decision on your own data, judged by your own team. Our engineers build it with you, or your engineers build it in GenX."
                        />
                        <div className="flex flex-col gap-3 lg:items-end">
                            <BookDemoButton />
                            <Link href="/contact" className="-my-1 inline-flex min-h-[32px] items-center py-1 text-[15px] text-fg-mid underline decoration-border-strong underline-offset-4 hover:text-fg-strong transition-colors">
                                Need help getting a pilot into production? Contact us
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
