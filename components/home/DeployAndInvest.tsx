import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { DEPLOYMENTS, SECURITY_ROADMAP, SECURITY_TODAY } from './content';
import { SectionHead } from './SectionHead';

/**
 * Deployment as one scale of where the data lives, then the security that is
 * true today, with what comes next labelled as next.
 */
export function DeployYourWay() {
  return (
    <section id="deploy" className="py-20 md:py-28 border-t border-border bg-[var(--band)] scroll-mt-16">
      <Container size="wide">
        <SectionHead
          title="Your data, your rules, your infrastructure."
          lead="Choose how close to your own network the platform runs. Every option is the same product."
        />

        <div className="mt-14">
          <div className="hidden lg:flex justify-between text-[13px] text-fg-subtle">
            <span>Fastest to start</span>
            <span>Data never leaves your network</span>
          </div>
          <div aria-hidden className="hidden lg:block mt-3 h-px bg-gradient-to-r from-[var(--brand)] to-[var(--decision)]" />
          <ol className="mt-0 lg:mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {DEPLOYMENTS.map(d => (
              <li key={d.name} className="border-t border-border pt-5 lg:border-0 lg:pt-0">
                <p className="font-display text-[22px] font-semibold text-fg-strong">{d.name}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-fg-mid">{d.line}</p>
              </li>
            ))}
          </ol>
        </div>

        {/* The full list lives on the Security page; the home page links to it to stay short. */}
        <p className="mt-12">
          <Link href="/platform/security-governance/" className="inline-flex min-h-[44px] items-center text-[15px] font-medium text-brand hover:underline underline-offset-4">
            See the security built into the product today →
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** Security that is true today, then what is planned. Shared by the home page and the Security page. */
export function SecurityToday() {
  return (
    <div className="mt-20">
      <h3 className="font-display text-[22px] font-semibold text-fg-strong">Security in the product today</h3>
      <ul className="mt-6 grid grid-cols-2 lg:grid-cols-3 gap-px overflow-hidden rounded-xl border border-border bg-border">
        {SECURITY_TODAY.map(s => (
          <li key={s.k} className="bg-bg-elevated p-4 sm:p-6">
            <p className="flex items-start gap-2 text-[16px] sm:text-[17px] leading-snug font-semibold text-fg-strong"><Check />{s.k}</p>
            <p className="mt-1.5 text-[14px] sm:text-[15px] leading-snug text-fg-mid">{s.d}</p>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="text-[14px] text-fg-subtle">On the roadmap</span>
        {SECURITY_ROADMAP.map(s => (
          <span key={s} className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-[13px] text-fg-mid">
            {s}<span className="text-[12px] text-[var(--signal)]">Planned</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function Check() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="mt-[3px] h-4 w-4 shrink-0 text-[var(--decision)]" fill="none" stroke="currentColor" strokeWidth="2.2">
      <path d="M4 10.5l4 4 8-9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
