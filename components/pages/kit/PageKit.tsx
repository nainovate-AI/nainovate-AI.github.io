'use client';
import { ProductVisual, type VisualKind } from '@/components/visuals/ProductVisuals';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';

/**
 * Building blocks for the platform and decision-intelligence pages, in the
 * same language as the home page: left-aligned display headings, ruled lists
 * instead of card walls, plain buttons, real product screens.
 * Copy rule for every page that uses this kit: claim only what the product
 * does today; anything planned is labelled "On the roadmap".
 */

import Link from 'next/link';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { useDemoGate } from '@/components/ui/DemoGate';
import { SectionHead } from '@/components/home/SectionHead';
import { BrowserFrame } from '@/components/home/HomeHero';
import { BOOK_DEMO, DEPLOYMENTS } from '@/components/home/content';
import { SecurityToday } from '@/components/home/DeployAndInvest';

export { SectionHead, BrowserFrame, BOOK_DEMO };

const btnSolid =
  'lt-btn inline-flex justify-center rounded-full bg-brand-fill px-7 py-3.5 text-[15px] font-semibold text-brand-fg hover:bg-brand-fill-hover transition-colors';
const btnOutline =
  'lt-btn-outline inline-flex justify-center rounded-full border border-border-strong px-7 py-3.5 text-[15px] font-medium text-fg-strong hover:bg-surface-hover transition-colors';

export function BookDemoButton({ outline = false }: { outline?: boolean }) {
  return (
    <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className={outline ? btnOutline : btnSolid}>
      Book a demo
    </a>
  );
}

/** Opens the lead form first, then the live demo workspace. */
export function TryDemoButton({ solid = false }: { solid?: boolean }) {
  const { requestDemo, gateModal } = useDemoGate();
  return (
    <>
      <button type="button" onClick={() => requestDemo('/demo')} className={solid ? btnSolid : btnOutline}>
        Try the demo
      </button>
      {gateModal}
    </>
  );
}

export function ButtonLink({ href, children, solid = false }: { href: string; children: ReactNode; solid?: boolean }) {
  return (
    <Link href={href} className={solid ? btnSolid : btnOutline}>
      {children}
    </Link>
  );
}

export function Actions({ children, className = 'mt-10' }: { children: ReactNode; className?: string }) {
  return <div className={`flex flex-col sm:flex-row gap-3 ${className}`}>{children}</div>;
}

/** First screen: what it is, who it is for, what to do next. */
export function PageHero({
  kicker,
  title,
  lead,
  actions,
  points,
  aside,
}: {
  kicker: string;
  title: string;
  lead: ReactNode;
  actions?: ReactNode;
  points?: string[];
  aside?: ReactNode;
}) {
  const text = (
    <div>
      <p className="text-[15px] text-fg-mid">{kicker}</p>
      <h1 className="lt-ink-title mt-5 max-w-4xl font-display text-[40px] leading-[1.04] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.035em] text-fg-strong">
        {title}
      </h1>
      <div className="mt-7 max-w-[40rem] text-[18px] leading-relaxed text-fg-mid">{lead}</div>
      {actions && <Actions>{actions}</Actions>}
      {points && points.length > 0 && (
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-[14.5px] text-fg-mid">
          {points.map(p => (
            <li key={p} className="flex items-center gap-2">
              <Tick />
              {p}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-16 md:pb-24">
      <HeroBackdrop />
      <Container size="wide" className="relative">
        {aside ? (
          <div className="grid gap-12 lg:gap-16 lg:grid-cols-[1.05fr_1fr] items-center">
            {text}
            <div className="min-w-0">{aside}</div>
          </div>
        ) : (
          text
        )}
      </Container>
    </section>
  );
}

/** A page section with the home-page heading and a hairline above it. */
export function Block({
  id,
  title,
  lead,
  children,
  side,
}: {
  id?: string;
  title: string;
  lead?: string;
  children?: ReactNode;
  /** Heading on the left, content on the right (like the home FAQ). */
  side?: boolean;
}) {
  return (
    <section id={id} className="lt-block py-20 md:py-28 border-t border-border scroll-mt-16">
      <Container size="wide">
        {side ? (
          <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr] items-start">
            <SectionHead title={title} lead={lead} />
            <div className="min-w-0">{children}</div>
          </div>
        ) : (
          <>
            <SectionHead title={title} lead={lead} />
            {children && <div className="mt-12">{children}</div>}
          </>
        )}
      </Container>
    </section>
  );
}

export type Row = { k: string; d: ReactNode; href?: string; tag?: string };

/** Term on the left, explanation on the right, hairlines between rows. */
export function RuledList({ rows, wide = false }: { rows: Row[]; wide?: boolean }) {
  return (
    <dl className="border-t border-border">
      {rows.map(r => (
        <div
          key={r.k}
          className={`grid gap-2 border-b border-border py-6 ${wide ? 'sm:grid-cols-[18rem_1fr]' : 'sm:grid-cols-[14rem_1fr]'} sm:gap-8`}
        >
          <dt className="font-display text-[18px] font-semibold text-fg-strong">
            {r.href ? (
              <Link href={r.href} className="group -my-2 inline-block py-2 hover:text-brand transition-colors">
                {r.k} <span aria-hidden className="text-fg-subtle group-hover:text-brand transition-colors">→</span>
              </Link>
            ) : (
              r.k
            )}
            {r.tag && <Tag>{r.tag}</Tag>}
          </dt>
          <dd className="text-[15.5px] leading-relaxed text-fg-mid">{r.d}</dd>
        </div>
      ))}
    </dl>
  );
}

/** Short items in two ruled columns, title over text. */
export function RuledGrid({ rows, cols = 2 }: { rows: Row[]; cols?: 2 | 3 }) {
  return (
    <ul className={`grid gap-x-10 border-t border-border sm:grid-cols-2 ${cols === 3 ? 'lg:grid-cols-3' : ''}`}>
      {rows.map(r => (
        <li key={r.k} className="border-b border-border py-6">
          <p className="font-display text-[18px] font-semibold text-fg-strong">
            {r.k}
            {r.tag && <Tag>{r.tag}</Tag>}
          </p>
          <div className="mt-2 text-[15.5px] leading-relaxed text-fg-mid">{r.d}</div>
        </li>
      ))}
    </ul>
  );
}

/** A real sequence: numbered rows. */
export function Steps({ steps }: { steps: { k: string; d: ReactNode }[] }) {
  return (
    <ol className="border-t border-border">
      {steps.map((s, i) => (
        <li key={s.k} className="grid grid-cols-[3rem_1fr] border-b border-border py-7">
          <span className="lt-step-num font-display text-[22px] font-semibold tabular-nums text-fg-subtle">{i + 1}</span>
          <div>
            <p className="font-display text-[22px] font-semibold text-fg-strong">{s.k}</p>
            <div className="mt-2 text-[16px] leading-relaxed text-fg-mid">{s.d}</div>
          </div>
        </li>
      ))}
    </ol>
  );
}

/** Links to related pages as ruled rows. */
export function LinkRows({ links }: { links: { title: string; d: string; href: string }[] }) {
  return (
    <ul className="border-t border-border">
      {links.map(l => (
        <li key={l.href} className="border-b border-border">
          <Link
            href={l.href}
            className="group grid gap-1 py-5 sm:grid-cols-[18rem_1fr_auto] sm:items-center sm:gap-8"
          >
            <span className="font-display text-[18px] font-semibold text-fg-strong group-hover:text-brand transition-colors">
              {l.title}
            </span>
            <span className="text-[15.5px] text-fg-mid">{l.d}</span>
            <svg aria-hidden viewBox="0 0 16 16" className="hidden sm:block h-4 w-4 text-fg-subtle group-hover:text-fg-strong transition-colors" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M6 3l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** A real product screen in the browser frame, with an honest caption. */
export function Screen({ kind, alt, caption }: { kind: VisualKind; alt: string; caption?: string }) {
  return (
    <figure className="mx-auto w-full max-w-4xl">
      <ProductVisual kind={kind} label={alt} />
      {caption && <figcaption className="mt-5 text-[14px] text-fg-subtle">{caption}</figcaption>}
    </figure>
  );
}

/** Text beside a visual; stacks on small screens. */
export function Split({ children, visual, flip = false }: { children: ReactNode; visual: ReactNode; flip?: boolean }) {
  return (
    <div className="grid gap-10 lg:grid-cols-2 lg:gap-16 items-start">
      <div className={`min-w-0 ${flip ? 'lg:order-2' : ''}`}>{children}</div>
      <div className={`min-w-0 ${flip ? 'lg:order-1' : ''}`}>{visual}</div>
    </div>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="ml-2 inline-flex translate-y-[-2px] items-center rounded-full border border-border px-2.5 py-0.5 align-middle font-sans text-[12px] font-normal text-fg-subtle">
      {children}
    </span>
  );
}

/** Marks a worked example as fictional so no one reads it as a customer result. */
export function IllustrativeNote({ children = 'Illustrative example with fictional names and data.' }: { children?: ReactNode }) {
  return <p className="text-[14px] text-fg-subtle">{children}</p>;
}

export function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-[var(--decision)]" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Closing next step. The footer already carries the generic demo band, so this one is specific. */
export function NextStep({ title, lead, actions }: { title: string; lead?: string; actions: ReactNode }) {
  return (
    <section className="lt-block py-20 md:py-28 border-t border-border">
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
          <SectionHead title={title} lead={lead} />
          <Actions className="lg:justify-end">{actions}</Actions>
        </div>
      </Container>
    </section>
  );
}

/**
 * Deployment options and the security that is true today. Same shape and
 * wording as the home section (DEPLOYMENTS from components/home/content).
 */
export function DeployAndSecurity() {
  return (
    <Block title="Your data, your rules, your infrastructure." lead="Choose how close to your own network the platform runs. Every option is the same product.">
      <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
        {DEPLOYMENTS.map(d => (
          <li key={d.name} className="border-t border-border pt-5">
            <p className="font-display text-[22px] font-semibold text-fg-strong">{d.name}</p>
            <p className="mt-2 text-[15px] leading-relaxed text-fg-mid">{d.line}</p>
          </li>
        ))}
      </ol>
      <SecurityToday />
    </Block>
  );
}
