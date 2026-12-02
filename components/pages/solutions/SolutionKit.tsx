import Link from 'next/link';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { TryDemoButton } from './TryDemoButton';
import { SectionHead } from '@/components/home/SectionHead';
import { BOOK_DEMO } from '@/components/home/content';

/**
 * Building blocks for the solution, company and team pages, in the same
 * language as the home page: left-aligned display headings, ruled lists
 * instead of card walls, one primary action.
 */

export { SectionHead, BOOK_DEMO };

const primaryBtn =
  'inline-flex justify-center rounded-full bg-brand-fill px-7 py-3.5 text-[15px] font-semibold text-brand-fg hover:bg-brand-fill-hover transition-colors';
const secondaryBtn =
  'inline-flex justify-center rounded-full border border-border-strong px-7 py-3.5 text-[15px] font-medium text-fg-strong hover:bg-surface-hover transition-colors';

export function BookDemoButton({ label = 'Book a demo' }: { label?: string }) {
  return (
    <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className={primaryBtn}>
      {label}
    </a>
  );
}

export function SecondaryButton({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith('http');
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={secondaryBtn}>{children}</a>
  ) : (
    <Link href={href} className={secondaryBtn}>{children}</Link>
  );
}

/** First screen: what it is, who it is for, what to do next. */
export function PageHero({
  kicker,
  title,
  lead,
  actions,
  aside,
}: {
  kicker: string;
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
      <HeroBackdrop />
      <Container size="wide" className="relative">
        <div className={aside ? 'grid gap-12 lg:gap-16 lg:grid-cols-[1.05fr_1fr] items-center' : ''}>
          <div className="max-w-4xl">
            <p className="text-[15px] text-fg-mid">{kicker}</p>
            <h1 className="lt-ink-title mt-5 font-display text-[40px] leading-[1.04] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.035em] text-fg-strong">
              {title}
            </h1>
            <div className="mt-7 max-w-[40rem] text-[18px] leading-relaxed text-fg-mid">{lead}</div>
            {actions !== null && (
              <div className="mt-10 flex flex-col sm:flex-row gap-3">
                {actions ?? <BookDemoButton />}
              </div>
            )}
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}

export function Block({
  id,
  title,
  lead,
  children,
  className = '',
}: {
  id?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <section id={id} className={`py-20 md:py-28 border-t border-border scroll-mt-16 ${className}`}>
      <Container size="wide">
        <SectionHead title={title} lead={lead} />
        {children && <div className="mt-12 md:mt-14">{children}</div>}
      </Container>
    </section>
  );
}

/** Two-column ruled list: term on the left, explanation on the right. */
export function RuledList({ items }: { items: { k: ReactNode; d: ReactNode; href?: string }[] }) {
  return (
    <dl className="border-t border-border">
      {items.map((it, i) => (
        <div key={i} className="grid gap-2 sm:grid-cols-[16rem_1fr] border-b border-border py-6">
          <dt className="font-display text-[19px] font-semibold text-fg-strong">
            {it.href ? (
              <Link href={it.href} className="group -my-2 inline-block py-2 hover:text-brand transition-colors">{it.k} <span aria-hidden className="text-fg-subtle group-hover:text-brand transition-colors">→</span></Link>
            ) : (
              it.k
            )}
          </dt>
          <dd className="text-[16px] leading-relaxed text-fg-mid">{it.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Numbered steps, only for things that really happen in order. */
export function Steps({ steps }: { steps: { k: string; d: string }[] }) {
  return (
    <ol className="border-t border-border">
      {steps.map((s, i) => (
        <li key={s.k} className="grid grid-cols-[3rem_1fr] border-b border-border py-7">
          <span className="font-display text-[22px] font-semibold tabular-nums text-fg-subtle">{i + 1}</span>
          <div>
            <p className="font-display text-[21px] font-semibold text-fg-strong">{s.k}</p>
            <p className="mt-2 text-[16px] leading-relaxed text-fg-mid">{s.d}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function BeforeAfter({ before, after }: { before: string; after: string }) {
  return (
    <div>
      <dl className="grid gap-6 sm:grid-cols-2">
        <div>
          <dt className="text-[14px] text-fg-subtle">Today</dt>
          <dd className="mt-1.5 text-[16px] leading-relaxed text-fg-mid">{before}</dd>
        </div>
        <div>
          <dt className="lt-brand-label text-[14px] text-[var(--decision)]">With Nainovate</dt>
          <dd className="mt-1.5 text-[16px] leading-relaxed text-fg-strong">{after}</dd>
          <dd className="mt-3">
            <TryDemoButton href="/demo/decision-nia" label="See it in the enterprise demo →" className="py-1.5 text-[14px] font-medium text-brand hover:underline underline-offset-4" />
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** A framed panel for illustrative screens built in HTML. Always says it holds sample data. */
export function ExamplePanel({ title, note = 'Example with sample data', children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <figure className="rounded-xl border border-border-strong bg-bg-elevated overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 border-b border-border bg-surface">
        <span className="text-[14px] text-fg-strong">{title}</span>
        <span className="text-[12.5px] text-fg-subtle shrink-0">{note}</span>
      </div>
      {children}
    </figure>
  );
}

/** A question and an answer, the way Ask shows them. Static, illustrative. */
export function ExampleExchange({ title, question, answer, footnote }: { title: string; question: string; answer: string[]; footnote?: string }) {
  return (
    <ExamplePanel title={title}>
      <div className="p-5 sm:p-6 space-y-5">
        <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-sm bg-brand-fill px-4 py-3 text-[15px] leading-relaxed text-brand-fg">
          {question}
        </div>
        <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-border bg-bg px-4 py-3 text-[15px] leading-relaxed text-fg-mid space-y-2">
          {answer.map((a, i) => (
            <p key={i} className={i === 0 ? 'text-fg-strong' : ''}>{a}</p>
          ))}
        </div>
        {footnote && <p className="text-[13px] text-fg-subtle">{footnote}</p>}
      </div>
    </ExamplePanel>
  );
}

/** Links to neighbouring pages, so a reader never hits a dead end. */
export function RelatedLinks({ title = 'Related', links }: { title?: string; links: { label: string; href: string; d: string }[] }) {
  return (
    <section className="lt-block py-16 md:py-20 border-t border-border">
      <Container size="wide">
        <h2 className="font-display text-[22px] font-semibold text-fg-strong">{title}</h2>
        <ul className="mt-6 grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3 border-t border-border">
          {links.map(l => (
            <li key={l.href} className="border-b border-border py-5">
              <Link href={l.href} className="group block">
                <span className="text-[17px] font-medium text-fg-strong group-hover:text-brand transition-colors">{l.label}</span>
                <span className="mt-1 block text-[15px] leading-relaxed text-fg-mid">{l.d}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export const SOLUTION_LINKS = {
  customerSuccess: { label: 'Account management', href: '/solutions/customer-success/', d: 'Key accounts watched every day, with the next step ready.' },
  customerSupport: { label: 'Customer service', href: '/solutions/customer-support/', d: 'Sourced answers from delivery records and policies; a person sends every reply.' },
  sales: { label: 'Sales', href: '/solutions/sales/', d: 'Each deal with the delivery and service signals behind it.' },
  delivery: { label: 'Operations and dispatch', href: '/solutions/delivery/', d: 'Route, truck and rollout risk raised while there is still time to act.' },
  operations: { label: 'Internal operations', href: '/solutions/operations/', d: 'Documents, screening, requests and search inside the company.' },
  engagement: { label: 'Customer and citizen service', href: '/solutions/engagement/', d: 'Faster, sourced answers with a person still in charge.' },
  intelligence: { label: 'Analytics and compliance', href: '/solutions/intelligence/', d: 'Dashboards, watchlists and checks over the data you already hold.' },
};

export function PrimaryLink({ href, children }: { href: string; children: ReactNode }) {
  return <Link href={href} className={primaryBtn}>{children}</Link>;
}

