import Link from 'next/link';
import { Metadata } from 'next';
import { Block, BookDemoButton, PageHero, RuledList, SecondaryButton } from '@/components/pages/solutions/SolutionKit';

export const metadata: Metadata = {
    title: 'Research and reports',
    description: 'Two short Nainovate guides on enterprise AI: why AI pilots stall before production, and how ready an organisation is to use AI responsibly.',
    keywords: 'AI reports, AI research, enterprise AI, AI implementation, AI compliance',
    alternates: { canonical: '/reports' },
    openGraph: {
        title: 'Research and reports | Nainovate',
        description: 'Two short Nainovate guides on enterprise AI: why AI pilots stall before production, and how ready an organisation is to use AI responsibly.',
        images: ['/images/og-home.jpg'],
    },
};

type Report = {
    href: string;
    audience: string;
    title: string;
    question: string;
    learn: string[];
    read: string;
};

// Qualitative guides; no survey figures.
const REPORTS: Report[] = [
    {
        href: '/ai-implementation-index/',
        audience: 'For business leaders',
        title: 'Enterprise AI Implementation Guide',
        question: 'Why do so many AI pilots never reach production?',
        learn: ['Why pilots stall, and how to avoid it', 'Five stages from first experiments to daily use', 'What each stage needs next'],
        read: 'Short read',
    },
    {
        href: '/ai-readiness-report-2025/',
        audience: 'For compliance and governance teams',
        title: 'AI Readiness Guide',
        question: 'Is your organisation ready to use AI responsibly?',
        learn: ['A readiness checklist', 'Five pillars of AI readiness', 'Compliance requirements to plan for'],
        read: 'Short read',
    },
];

export default function ReportsPage() {
    return (
        <main className="relative bg-bg">
            <PageHero
                kicker="Nainovate guides"
                title="Two guides on what makes enterprise AI work."
                lead={<p>One on why AI pilots stall before production, one on how ready an organisation is to use AI responsibly. Both are free to read.</p>}
                actions={null}
            />

            <section className="pb-20 md:pb-28">
                <div className="max-w-container-wide mx-auto px-4 sm:px-6 md:px-8 grid gap-6 lg:grid-cols-2">
                    {REPORTS.map(r => (
                        <Link key={r.href} href={r.href} className="group flex flex-col rounded-xl border border-border bg-bg-elevated p-6 md:p-8 hover:border-border-strong transition-colors">
                            <p className="text-[14px] text-fg-subtle">{r.audience}</p>
                            <h2 className="mt-2 font-display text-[28px] leading-tight font-semibold tracking-[-0.02em] text-fg-strong">{r.title}</h2>
                            <div className="mt-8 border-y border-border py-6">
                                <p className="font-display text-[22px] leading-snug font-semibold text-fg-strong">{r.question}</p>
                            </div>
                            <ul className="mt-6 space-y-2 text-[15.5px] text-fg-mid">
                                {r.learn.map(l => <li key={l}>{l}</li>)}
                            </ul>
                            <div className="mt-auto pt-8 flex items-center justify-between gap-4">
                                <span className="text-[14px] text-fg-subtle">{r.read}</span>
                                <span className="text-[15px] font-medium text-fg-strong group-hover:text-brand transition-colors">Read the guide</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>

            <Block title="Why these guides matter now">
                <RuledList
                    items={[
                        { k: 'Pilots that stall', d: 'A stalled pilot costs time, budget and trust. The Implementation Guide shows where pilots go wrong and how to get one into production.' },
                        { k: 'Rules that differ by market', d: 'Rules for AI differ from one market to the next. The Readiness Guide sets out what they commonly ask for and how to prepare.' },
                    ]}
                />
            </Block>

            <Block title="From reading to doing" lead="If a guide describes a problem you have, we can start on one decision with your own data.">
                <div className="flex flex-col sm:flex-row gap-3">
                    <BookDemoButton />
                    <SecondaryButton href="/ai-center-of-excellence/">See the AI centre of excellence</SecondaryButton>
                </div>
            </Block>
        </main>
    );
}
