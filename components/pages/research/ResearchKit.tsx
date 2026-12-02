import Link from 'next/link';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';

/**
 * Shared layout for the two research report pages, in the home-page language:
 * left-aligned display headings, ruled rows, figures with labels, no icons.
 * The request form logic stays in each page; this file only frames it.
 */

export const btnPrimary =
  'liquid-glass liquid-glass-brand liquid-glass-press inline-flex w-full sm:w-auto justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white disabled:opacity-50 disabled:cursor-not-allowed';
export const btnSecondary =
  'liquid-glass liquid-glass-press inline-flex w-full sm:w-auto justify-center rounded-full px-7 py-3.5 text-[15px] font-medium text-fg-strong disabled:opacity-50';

export const fieldClass =
  'w-full rounded-lg border border-border-strong bg-bg px-4 py-3 text-[15px] text-fg-strong placeholder:text-fg-subtle focus:border-brand focus:outline-none transition-colors disabled:opacity-60';

/** First screen: back link, kicker, title, lead and the next step. */
export function ReportHero({ kicker, title, lead, actions }: { kicker: string; title: string; lead: ReactNode; actions: ReactNode }) {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-32 pb-16 md:pb-24">
      <HeroBackdrop />
      <Container size="wide" className="relative">
        <Link href="/reports" className="group -my-2 inline-flex items-center gap-2 py-2 text-[14px] text-fg-mid hover:text-fg-strong transition-colors">
          <svg aria-hidden className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          All reports
        </Link>
        <div className="mt-10 md:mt-14 max-w-4xl">
          <p className="text-[15px] text-fg-mid">{kicker}</p>
          <h1 className="lt-ink-title mt-5 font-display text-[40px] leading-[1.04] sm:text-[52px] lg:text-[60px] font-semibold tracking-[-0.035em] text-fg-strong">
            {title}
          </h1>
          <div className="mt-7 max-w-[40rem] text-[18px] leading-relaxed text-fg-mid">{lead}</div>
          <div className="mt-10 flex flex-col sm:flex-row gap-3">{actions}</div>
        </div>
      </Container>
    </section>
  );
}

export type Figure = { value: string; label: string; note?: string; tone?: string };

/** A row of headline figures, each over a hairline with an optional coloured bar. */
export function Figures({ items, cols = 4 }: { items: Figure[]; cols?: 2 | 4 }) {
  return (
    <ul className={`grid gap-x-8 gap-y-10 ${cols === 4 ? 'grid-cols-2 lg:grid-cols-4' : 'sm:grid-cols-2'}`}>
      {items.map(f => (
        <li key={f.label} className="border-t border-border pt-5">
          <span aria-hidden className="block h-1 w-8 rounded-full" style={{ background: f.tone ?? 'var(--border-strong)' }} />
          <p className="mt-5 font-display text-[40px] sm:text-[48px] leading-none font-semibold tracking-[-0.03em] tabular-nums text-fg-strong">{f.value}</p>
          <p className="mt-3 text-[16px] text-fg-strong">{f.label}</p>
          {f.note && <p className="mt-1 text-[14px] leading-snug text-fg-subtle">{f.note}</p>}
        </li>
      ))}
    </ul>
  );
}

/** The panel that follows a clickable row: one line and a way to talk to us. */
export function DetailPanel({ title, children, action }: { title?: string; children: ReactNode; action: string }) {
  return (
    <div className="mt-8 max-w-2xl rounded-xl border border-border bg-bg-elevated p-6">
      {title && <p className="font-display text-[18px] font-semibold text-fg-strong">{title}</p>}
      <p className={`${title ? 'mt-2 ' : ''}text-[15.5px] leading-relaxed text-fg-mid`}>{children}</p>
      <Link href="/contact" className={`mt-5 ${btnSecondary}`}>{action}</Link>
    </div>
  );
}

/** Dialog frame for the report request form. Markup only; the form lives in the page. */
export function ReportModal({ title, lead, children }: { title: string; lead?: string; children: ReactNode }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/70 backdrop-blur-sm p-4 sm:p-6 md:p-8">
      <div role="dialog" aria-modal="true" aria-label={title} className="relative my-auto w-full max-w-md rounded-xl border border-border-strong bg-bg-elevated p-6 md:p-8">
        <h2 className="font-display text-[24px] md:text-[28px] font-semibold tracking-[-0.02em] text-fg-strong">{title}</h2>
        {lead && <p className="mt-3 text-[15px] leading-relaxed text-fg-mid">{lead}</p>}
        <div className="mt-6">{children}</div>
      </div>
    </div>
  );
}

/** Shown in the dialog after a successful request. */
export function ReportSent({ email }: { email: string }) {
  return (
    <div className="py-6">
      <span aria-hidden className="block h-1 w-8 rounded-full bg-[var(--decision)]" />
      <p className="mt-5 font-display text-[20px] font-semibold text-fg-strong">Check your email</p>
      <p className="mt-2 text-[15px] leading-relaxed text-fg-mid">
        We have sent the download link to <strong className="text-fg-strong">{email}</strong>
      </p>
    </div>
  );
}
