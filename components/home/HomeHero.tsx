import { Container } from '@/components/ui/Container';
import { BOOK_DEMO } from './content';
import { LiveDecision } from './LiveDecision';
import { GlassDashboard } from './GlassDashboard';
import { SectionHead } from './SectionHead';

/** One fixed message, then the product as a designed, living illustration (menu names left out). */
export function HomeHero() {
  return (
    <section className="relative overflow-hidden pt-28 md:pt-36 pb-20 md:pb-28">
      <div
        aria-hidden
        className="hero-glow pointer-events-none absolute left-1/2 top-0 h-[700px] w-[1200px] -translate-x-1/2 rounded-full blur-3xl"
      />
      <div aria-hidden className="hero-grid pointer-events-none absolute inset-0" />
      <div aria-hidden className="lt-aurora pointer-events-none absolute inset-x-0 top-0 h-[760px]" />
      <Container size="wide" className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="liquid-glass hero-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[14px] text-fg-strong">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--decision)]" />
            The Enterprise AI Decision Platform
          </p>
          <h1 className="lt-ink-title mt-7 font-display text-[42px] leading-[1.02] sm:text-[60px] xl:text-[76px] font-semibold tracking-[-0.04em] text-fg-strong">
            Your systems hold the signals. We turn them into decisions.
          </h1>
          <p className="mx-auto mt-7 max-w-[40rem] text-[19px] leading-relaxed text-fg">
            Nainovate sits on top of the systems you already run. It finds what needs attention,
            recommends the next step and records every decision your people make.
          </p>
          <p className="mx-auto mt-3 max-w-[40rem] text-[15px] leading-relaxed text-fg-mid">
            Our engineers build it with you, or your engineers build it in GenX.{' '}
            <a href="/how-we-work/" className="underline decoration-border-strong underline-offset-4 hover:text-fg-strong">How we work</a>
          </p>
          <div className="mt-10 flex flex-col sm:flex-row justify-center gap-3">
            <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-brand liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white">
              Book a demo
            </a>
            <a href="/platform/" className="liquid-glass liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-medium text-fg-strong">
              See the platform
            </a>
          </div>
          <ul className="mt-9 flex flex-wrap justify-center gap-x-8 gap-y-3 text-[14.5px] text-fg-mid">
            <li className="flex items-center gap-2"><Tick />Cloud, or AI on your own GPUs</li>
            <li className="flex items-center gap-2"><Tick />English, Hindi, Telugu, Arabic</li>
            <li className="flex items-center gap-2"><Tick />Every decision audited</li>
          </ul>
        </div>

        <div className="mx-auto mt-16 md:mt-20 max-w-6xl">
          <GlassDashboard />
        </div>
      </Container>
    </section>
  );
}

function Tick() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="h-4 w-4 text-[var(--decision)]" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** One decision, start to finish: the loop the product runs, in three sectors. */
export function DecisionDemo() {
  return (
    <section className="relative py-20 md:py-28 border-y border-border bg-[var(--band)]">
      <Container size="wide">
        {/* grid-cols-1 + min-w-0: a wide child must not widen the column past a phone screen. */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_1.25fr] items-center [&>*]:min-w-0">
          <div>
            <SectionHead
              title="Watch one decision happen."
              lead="A change in the data becomes a ranked signal, a recommendation, a person’s approval and a record anyone can check later. The same loop in every sector."
            />
            <dl className="mt-10 grid grid-cols-3 gap-4 max-w-md">
              <Legend tone="var(--signal)" label="Something needs attention" />
              <Legend tone="var(--brand)" label="The recommended step" />
              <Legend tone="var(--decision)" label="Decided and recorded" />
            </dl>
          </div>
          <LiveDecision />
        </div>
      </Container>
    </section>
  );
}

function Legend({ tone, label }: { tone: string; label: string }) {
  return (
    <div>
      <dt className="h-1.5 w-10 rounded-full" style={{ background: tone }} />
      <dd className="mt-3 text-[13.5px] leading-snug text-fg-mid">{label}</dd>
    </div>
  );
}

export function BrowserFrame({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`lt-browser relative rounded-xl border border-white/10 bg-bg-elevated overflow-hidden shadow-[0_50px_140px_-30px_rgba(99,102,241,0.55)] ring-1 ring-brand/20 ${className}`}>
      <div className="lt-browser-bar flex items-center gap-1.5 px-4 h-8 border-b border-border bg-surface">
        <span className="lt-dot-1 h-2 w-2 rounded-full bg-fg-faint" />
        <span className="lt-dot-2 h-2 w-2 rounded-full bg-fg-faint" />
        <span className="lt-dot-3 h-2 w-2 rounded-full bg-fg-faint" />
      </div>
      {children}
    </div>
  );
}
