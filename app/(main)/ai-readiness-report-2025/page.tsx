'use client';

import { useState } from 'react';
import Link from 'next/link';
import JsonLd from '@/components/seo/JsonLd';
import { Container } from '@/components/ui/Container';
import { Block, BookDemoButton } from '@/components/pages/solutions/SolutionKit';
import { SectionHead } from '@/components/home/SectionHead';
import { DetailPanel, ReportHero, btnSecondary } from '@/components/pages/research/ResearchKit';

// A qualitative readiness checklist: no survey figures or regional scores.
const CHECKLIST = [
    'A named owner for each AI use case, tied to a decision it should improve.',
    'The data each use case needs is known, reachable, and has an owner.',
    'One approved place to build, test and run AI, in the cloud or on your own servers.',
    'Written rules for what AI may do alone and what a person must approve.',
    'A record of every AI recommendation and every decision taken on it.',
    'People who use AI are trained to question it and to overrule it.',
];

export default function AIReadinessReport2025Page() {
    const [activePillar, setActivePillar] = useState<number | null>(null);

    // What each pillar covers, what "ready" looks like, and the usual gap.
    const pillars = [
        {
            id: 1, name: 'Strategy & leadership',
            detail: 'A named executive owns AI, and every project is tied to a business decision it should improve. Ready organisations fund a short list of use cases with clear owners instead of many pilots with none. The usual gap: pilots started by enthusiasm, with no one accountable for taking them to production.',
        },
        {
            id: 2, name: 'Data readiness',
            detail: 'The data an AI system needs is known, reachable and trusted: where it lives, who owns it, how fresh it is and who may see it. Ready organisations can connect a source in days, not quarters. The usual gap: the right data exists but sits in exports and spreadsheets nobody owns.',
        },
        {
            id: 3, name: 'Technology infrastructure',
            detail: 'A place to build, test and run AI that IT and security already approve: model access, connections to core systems, monitoring and a choice of cloud or on-premises. Ready organisations reuse one platform across use cases. The usual gap: every team builds its own stack, so nothing scales.',
        },
        {
            id: 4, name: 'Talent & culture',
            detail: 'The people who will use AI help shape it, and know when to trust it and when to overrule it. Ready organisations train decision makers, not only engineers, and reward using the new way of working. The usual gap: tools delivered to teams that were never asked what they needed.',
        },
        {
            id: 5, name: 'Governance & ethics',
            detail: 'Clear rules for what AI may do on its own, what needs a person to approve, and how every decision is recorded and reviewed. Ready organisations can explain any AI decision to an auditor or a regulator. The usual gap: policies on paper with no record of what the AI actually did.',
        },
    ];

    const requirements = [
        {
            requirement: 'Risk classification',
            description: 'Automated categorization of AI systems by risk level',
            critical: ['EU AI Act', 'NIST Framework']
        },
        {
            requirement: 'Consent management',
            description: 'User consent tracking and right to explanation',
            critical: ['GDPR', 'India DPDP']
        },
        {
            requirement: 'Data sovereignty',
            description: 'Local data storage and processing requirements',
            critical: ['GCC frameworks', 'India localization']
        },
        {
            requirement: 'Explainability',
            description: 'AI decision transparency and auditability',
            critical: ['EU AI Act', 'US federal guidelines']
        },
        {
            requirement: 'Audit trails',
            description: 'Complete documentation of AI decisions',
            critical: ['All jurisdictions']
        },
        {
            requirement: 'Human oversight',
            description: 'Human-in-the-loop validation processes',
            critical: ['EU high-risk', 'Healthcare/finance']
        }
    ];

    const trust = [
        { k: 'Risk assessment', d: 'Continuous evaluation of AI impact and mitigation strategies' },
        { k: 'Transparency', d: 'Clear documentation of AI decisions and reasoning' },
        { k: 'Accountability', d: 'Human oversight and clear responsibility chains' },
    ];

    const reportSchema = {
        "@context": "https://schema.org",
        "@type": "Article",
        "name": "AI Readiness Guide",
        "description": "A qualitative checklist for using AI responsibly: five pillars of readiness and the compliance requirements to plan for",
        "publisher": {
            "@type": "Organization",
            "name": "Nainovate"
        },
        "about": {
            "@type": "Thing",
            "name": "AI Governance and Compliance"
        }
    };

    return (
        <main className="relative bg-bg min-h-screen">
            <JsonLd data={reportSchema} />

            <ReportHero
                kicker="AI readiness guide"
                title="Is your organisation ready to use AI responsibly?"
                lead={<p>A practical checklist for compliance, risk and governance teams: the five pillars of readiness and what the rules in the EU, the US, India and the GCC commonly ask for.</p>}
                actions={
                    <>
                        <BookDemoButton />
                        <a href="#pillars" className={btnSecondary}>
                            See the five pillars
                        </a>
                    </>
                }
            />

            {/* Readiness checklist */}
            <Block title="A readiness checklist" lead="Six things ready organisations have in place before AI touches a real decision.">
                <ul className="border-t border-border">
                    {CHECKLIST.map(item => (
                        <li key={item} className="flex items-start gap-3 border-b border-border py-5 text-[16px] leading-relaxed text-fg-mid">
                            <svg aria-hidden viewBox="0 0 20 20" className="mt-[5px] h-4 w-4 shrink-0 text-[var(--decision)]" fill="none" stroke="currentColor" strokeWidth="2.2">
                                <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            {item}
                        </li>
                    ))}
                </ul>

                <p className="mt-14 max-w-3xl border-l-2 border-brand pl-6 font-display text-[22px] sm:text-[26px] leading-snug font-semibold tracking-[-0.02em] text-fg-strong">
                    AI readiness is defined not by how much AI you use, but by how responsibly you use it.
                </p>
            </Block>

            {/* Five pillars */}
            <Block id="pillars" title="The five pillars of AI readiness">
                <ol className="grid border-t border-border sm:grid-cols-2 lg:grid-cols-5 sm:gap-x-8">
                    {pillars.map(pillar => {
                        const active = activePillar === pillar.id;
                        return (
                            <li key={pillar.id} className="border-b border-border">
                                <button
                                    type="button"
                                    onClick={() => setActivePillar(pillar.id)}
                                    aria-pressed={active}
                                    className={`flex w-full items-baseline gap-4 px-3 py-5 text-left transition-colors hover:bg-surface-hover lg:flex-col lg:gap-3 ${active ? 'bg-bg-elevated' : ''}`}
                                >
                                    <span className="font-display text-[18px] font-semibold tabular-nums text-fg-subtle">{pillar.id}</span>
                                    <span className="font-display text-[18px] font-semibold text-fg-strong">{pillar.name}</span>
                                </button>
                            </li>
                        );
                    })}
                </ol>

                {activePillar && (
                    <DetailPanel title={pillars.find(p => p.id === activePillar)?.name} action="Talk to us about this pillar">
                        {pillars.find(p => p.id === activePillar)?.detail}
                    </DetailPanel>
                )}
            </Block>

            {/* Compliance requirements */}
            <Block title="Critical compliance requirements" lead="What you need in place to run AI in more than one jurisdiction.">
                <dl className="border-t border-border">
                    {requirements.map(item => (
                        <div key={item.requirement} className="grid gap-2 border-b border-border py-6 md:grid-cols-[16rem_1fr_16rem] md:gap-8">
                            <dt className="font-display text-[19px] font-semibold text-fg-strong">{item.requirement}</dt>
                            <dd className="text-[16px] leading-relaxed text-fg-mid">{item.description}</dd>
                            <dd className="flex flex-wrap gap-2 md:justify-end">
                                {item.critical.map(region => (
                                    <span key={region} className="inline-flex items-center rounded-full border border-border px-2.5 py-0.5 text-[13px] text-fg-subtle">
                                        {region}
                                    </span>
                                ))}
                            </dd>
                        </div>
                    ))}
                </dl>
            </Block>

            {/* Trust framework */}
            <Block title="The trust framework" lead="Three things every responsible AI deployment needs.">
                <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-3">
                    {trust.map(t => (
                        <li key={t.k} className="border-t border-border pt-5">
                            <p className="font-display text-[22px] font-semibold text-fg-strong">{t.k}</p>
                            <p className="mt-2 text-[15.5px] leading-relaxed text-fg-mid">{t.d}</p>
                        </li>
                    ))}
                </ul>
            </Block>

            {/* Next step */}
            <section className="py-20 md:py-28 border-t border-border">
                <Container size="wide">
                    <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
                        <SectionHead
                            title="Put the checklist to work"
                            lead="Talk to us about setting up governance for AI across your organisation, starting with one decision on your own data."
                        />
                        <div className="flex flex-col sm:flex-row gap-3 lg:justify-end">
                            <BookDemoButton />
                            <Link href="/ai-center-of-excellence/" className={btnSecondary}>
                                See the AI centre of excellence
                            </Link>
                        </div>
                    </div>
                </Container>
            </section>
        </main>
    );
}
