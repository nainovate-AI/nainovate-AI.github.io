'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { CTALink } from '@/components/ui/CTA';
import { useDemoGate } from '@/components/ui/DemoGate';
import { TryDemoButton } from '@/components/pages/solutions/TryDemoButton';
// import { ThemeToggle } from '@/components/ui/ThemeToggle';
// ThemeToggle temporarily hidden — dark theme only for now.
// Re-enable by uncommenting the import + <ThemeToggle /> below.

type LinkGroup = {
  heading: string;
  accent: string; // rgb triplet
  items: { label: string; href: string; external?: boolean; badge?: 'live' }[];
};

const groups: LinkGroup[] = [
  {
    heading: 'Platform',
    accent: '99, 102, 241',
    items: [
      { label: 'Platform overview', href: '/platform' },
      { label: 'How we work', href: '/how-we-work' },
      { label: 'Decision intelligence', href: '/decision-intelligence' },
      { label: 'Security', href: '/platform/security-governance' },
    ],
  },
  {
    heading: 'Nia: apply intelligence',
    accent: '99, 102, 241',
    items: [
      { label: 'Nia for Decision Makers', href: '/platform/nia' },
      { label: 'Signals and recommendations', href: '/decision-intelligence/signal-chain' },
      { label: 'Ask and search', href: '/decision-intelligence/ai-agent' },
      { label: 'Coordination Center', href: '/decision-intelligence/coordination' },
      { label: 'Trace and audit', href: '/decision-intelligence/trace-audit' },
    ],
  },
  {
    heading: 'GenX: build intelligence',
    accent: '99, 102, 241',
    items: [
      { label: 'GenX for AI Engineers', href: '/platform/ai-engineering-tools' },
      { label: 'Agent engine', href: '/platform/core' },
      { label: 'Workflows', href: '/platform/flow' },
      { label: 'Search and data', href: '/platform/search-data-ai' },
      { label: 'Development tools', href: '/platform/development-tools' },
      { label: 'Integrations', href: '/platform/integrations' },
    ],
  },
  {
    heading: 'By team',
    accent: '99, 102, 241',
    items: [
      { label: 'Account management', href: '/solutions/customer-success' },
      { label: 'Customer service', href: '/solutions/customer-support' },
      { label: 'Sales', href: '/solutions/sales' },
      { label: 'Operations and dispatch', href: '/solutions/delivery' },
      { label: 'All solutions', href: '/solutions' },
    ],
  },
  {
    heading: 'Company',
    accent: '99, 102, 241',
    items: [
      { label: 'About', href: '/about' },
      { label: 'Team', href: '/teams' },
      { label: 'Investors', href: '/investors' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    heading: 'Resources',
    accent: '99, 102, 241',
    items: [
      { label: 'Research and reports', href: '/reports' },
      { label: 'AI implementation guide', href: '/ai-implementation-index' },
      { label: 'AI readiness guide', href: '/ai-readiness-report-2025' },
      { label: 'AI centre of excellence', href: '/ai-center-of-excellence' },
      { label: 'FAQ', href: '/faq' },
    ],
  },
];

export function Footer() {
  const rawPath = usePathname() || '/';
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  const { requestDemo, gateModal } = useDemoGate();
  return (
    <footer className="relative border-t border-border-strong overflow-hidden">
      {/* Aurora ambient backdrop */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-70">
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse at 10% 20%, rgba(139,92,246,0.10), transparent 55%), radial-gradient(ellipse at 90% 60%, rgba(34,211,238,0.08), transparent 55%), radial-gradient(ellipse at 40% 90%, rgba(236,72,153,0.08), transparent 55%)',
          }}
        />
      </div>

      <Container size="wide" className="relative">
        {/* Editorial closing statement — display type with gradient */}
        <div className="pt-16 md:pt-24 pb-14 md:pb-20 grid lg:grid-cols-12 gap-8 lg:gap-16 items-end border-b border-border">
          <div className="lg:col-span-8">
            <Eyebrow tone="muted" withDot className="mb-6">
              Let&apos;s work together
            </Eyebrow>
            <p className="text-h2 leading-[1.1] tracking-[-0.02em]">
              <span className="block text-fg-strong">See your own data</span>
              <span className="block text-gradient-aurora">become decisions and actions.</span>
            </p>
          </div>
          <div className="lg:col-span-4 lg:pl-8 lg:border-l lg:border-border flex flex-col gap-6">
            <p className="text-body-lg text-fg-mid leading-relaxed">
              A 30-minute demo on a workspace like yours. Bring one question you wish you could answer every morning.
            </p>
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <CTALink href="https://calendly.com/naveen-nainovate/30min" variant="solid" size="md" arrow>
                Book a demo
              </CTALink>
              <TryDemoButton
                label="or explore the demo yourself →"
                className="inline-flex min-h-[44px] items-center text-[15px] text-fg-mid underline decoration-border-strong underline-offset-4 hover:text-fg-strong transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Link groups — accented per column */}
        <nav aria-label="Footer" className="py-14 md:py-20">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-x-6 gap-y-12">
            {groups.map((group) => (
              <div key={group.heading}>
                <div className="flex items-center gap-2 mb-6">
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-1.5 rounded-full"
                    style={{
                      background: `rgb(${group.accent})`,
                      boxShadow: `0 0 8px rgba(${group.accent},0.7)`,
                    }}
                  />
                  <h3 className="text-eyebrow text-fg-strong">{group.heading}</h3>
                </div>
                <ul className="space-y-0 md:space-y-3">
                  {group.items.map((item) => {
                    const isDemo = item.href.startsWith('/demo');
                    // 44 px tall on touch screens so a thumb hits one link, not its neighbour.
                    const linkClass =
                      'group inline-flex min-h-[44px] md:min-h-0 items-center gap-2 text-body-sm text-fg-muted transition-colors duration-300';
                    const onEnter = (e: React.MouseEvent | React.FocusEvent) => {
                      (e.currentTarget as HTMLElement).style.color = `rgb(${group.accent})`;
                    };
                    const onLeave = (e: React.MouseEvent | React.FocusEvent) => {
                      (e.currentTarget as HTMLElement).style.color = '';
                    };
                    const inner = (
                      <>
                        <span>{item.label}</span>
                        {item.badge === 'live' && (
                          <span className="relative inline-flex w-1.5 h-1.5">
                            <span className="absolute inline-flex h-full w-full rounded-full opacity-70 animate-ping" style={{ background: '#10b981' }} />
                            <span className="relative inline-flex w-1.5 h-1.5 rounded-full" style={{ background: '#10b981' }} />
                          </span>
                        )}
                        <span aria-hidden="true" className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-1 group-hover:translate-x-0">
                          →
                        </span>
                      </>
                    );

                    return (
                      <li key={item.href}>
                        {isDemo ? (
                          <button
                            type="button"
                            onClick={() => requestDemo(item.href)}
                            className={linkClass}
                            onMouseEnter={onEnter}
                            onMouseLeave={onLeave}
                          >
                            {inner}
                          </button>
                        ) : (
                          <Link
                            href={item.href}
                            aria-current={path === item.href ? 'page' : undefined}
                            className={path === item.href ? `${linkClass} !text-fg-strong font-medium` : linkClass}
                            onMouseEnter={onEnter}
                            onMouseLeave={onLeave}
                          >
                            {inner}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </nav>

        {/* Meta row */}
        <div className="border-t border-border py-8 md:py-10 flex flex-col md:flex-row gap-8 md:items-center md:justify-between">
          <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
            <div className="flex items-center gap-3">
              <img
                src="/images/Nainovate_Dark_Mode.svg"
                alt="Nainovate"
                className="h-7 logo-dark"
                loading="lazy"
              />
              {/* 670 KB file, shown only in the light theme (off today). loading="lazy"
                  means a hidden image is never downloaded. */}
              <img
                src="/images/Nainovate_Genx_Light_Mode.svg"
                alt="Nainovate GenX"
                className="h-7 logo-light"
                loading="lazy"
              />
            </div>
            <p className="text-body-sm text-fg-muted">
              The Enterprise AI Decision Platform.
            </p>
          </div>
          <div className="flex items-center gap-6">
            {/* <ThemeToggle /> */}
            <p className="text-body-sm text-fg-muted">
              © {new Date().getFullYear()} Nainovate Technologies. All rights reserved.
            </p>
          </div>
        </div>
      </Container>
      {gateModal}
    </footer>
  );
}
