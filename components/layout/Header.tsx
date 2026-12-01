'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

const BOOK_DEMO = 'https://calendly.com/naveen-nainovate/30min';

type Item = { name: string; href: string; note?: string };
type Entry = { name: string; href?: string; items?: Item[] };

/** Seven entries and one action. Every older page stays reachable from here or the footer. */
const NAV: Entry[] = [
  { name: 'Home', href: '/' },
  {
    name: 'Platform',
    items: [
      { name: 'Platform overview', href: '/platform', note: 'One intelligence platform, two experiences' },
      { name: 'Nia for Decision Makers', href: '/platform/nia', note: 'Apply intelligence' },
      { name: 'GenX for AI Engineers', href: '/platform/ai-engineering-tools', note: 'Build intelligence' },
      { name: 'How we work', href: '/how-we-work', note: 'We build it with you, or your engineers build it' },
    ],
  },
  {
    name: 'Solutions',
    items: [
      { name: 'Account management', href: '/solutions/customer-success', note: 'Key accounts at risk, flagged before renewal' },
      { name: 'Customer service', href: '/solutions/customer-support', note: 'Draft replies with sources, sent by a person' },
      { name: 'Sales', href: '/solutions/sales', note: 'Account risk and a briefing before every meeting' },
      { name: 'Operations and dispatch', href: '/solutions/delivery', note: 'Route and roster risk, raised before it hits a customer' },
      { name: 'By sector', href: '/#sectors', note: 'Manufacturing, logistics, healthcare, finance, retail and public services' },
      { name: 'All solutions', href: '/solutions', note: 'Every solution, by team and by kind of work' },
    ],
  },
  { name: 'Security', href: '/platform/security-governance' },
  { name: 'Investors', href: '/investors' },
  {
    name: 'Company',
    items: [
      { name: 'About', href: '/about' },
      { name: 'Team', href: '/teams' },
      { name: 'Research and reports', href: '/reports' },
      { name: 'FAQ', href: '/faq' },
      { name: 'Contact', href: '/contact' },
    ],
  },
];

/**
 * Which top-level entry the current page belongs to, so the menu shows where you
 * are. Pages reachable only from the footer still light up their nearest entry.
 */
function sectionOf(path: string): string | null {
  if (path === '/') return 'Home';
  if (path === '/platform/security-governance') return 'Security';
  if (path === '/investors') return 'Investors';
  if (path.startsWith('/solutions')) return 'Solutions';
  if (path.startsWith('/platform') || path === '/how-we-work' || path.startsWith('/decision-intelligence')) return 'Platform';
  if (['/about', '/teams', '/reports', '/faq', '/contact'].includes(path) || path.startsWith('/ai-')) return 'Company';
  return null;
}

const ACTIVE_BAR = 'after:absolute after:left-3 after:right-3 after:-bottom-[3px] after:h-[2px] after:rounded-full after:bg-brand';

export function Header() {
  const rawPath = usePathname() || '/';
  const path = rawPath.length > 1 ? rawPath.replace(/\/+$/, '') : rawPath;
  // On the home page, the sectors section belongs to "Solutions": light it up while
  // that section fills the screen (or the URL points at it), "Home" otherwise.
  const [onSectors, setOnSectors] = useState(false);
  useEffect(() => {
    if (path !== '/') { setOnSectors(false); return; }
    const el = document.getElementById('sectors');
    const fromHash = () => setOnSectors(window.location.hash === '#sectors');
    fromHash();
    window.addEventListener('hashchange', fromHash);
    if (!el) return () => window.removeEventListener('hashchange', fromHash);
    // "In view" = the section crosses a line 40% down the screen.
    const io = new IntersectionObserver(([entry]) => setOnSectors(entry.isIntersecting), {
      rootMargin: '-40% 0px -60% 0px',
    });
    io.observe(el);
    return () => { io.disconnect(); window.removeEventListener('hashchange', fromHash); };
  }, [path]);
  const section = path === '/' && onSectors ? 'Solutions' : sectionOf(path);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  // Close a dropdown on Escape or a click outside it.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { setOpen(null); setMobile(false); } };
    const onClick = (e: MouseEvent) => { if (navRef.current && !navRef.current.contains(e.target as Node)) setOpen(null); };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('mousedown', onClick); };
  }, []);

  return (
    <header className="fixed top-0 w-full z-50 liquid-glass-bar">
      <nav ref={navRef} aria-label="Main" className="max-w-[1400px] mx-auto px-4 sm:px-6 md:px-10 h-16 flex items-center justify-between gap-6">
        <Link href="/" className="flex min-h-[44px] items-center shrink-0" aria-label="Nainovate home">
          <Image src="/images/Nainovate_Wordmark.svg" alt="Nainovate" width={118} height={16} className="h-4 w-auto logo-dark" priority unoptimized />
          <Image src="/images/Nainovate_Wordmark_Light.svg" alt="Nainovate" width={118} height={16} className="h-4 w-auto logo-light" priority unoptimized />
        </Link>

        <ul className="hidden lg:flex items-center gap-1">
          {NAV.map(e => (
            <li key={e.name} className="relative" onMouseEnter={() => e.items && setOpen(e.name)} onMouseLeave={() => e.items && setOpen(null)}>
              {e.items ? (
                <>
                  <button
                    type="button"
                    aria-expanded={open === e.name}
                    aria-haspopup="true"
                    onClick={() => setOpen(open === e.name ? null : e.name)}
                    className={`relative flex items-center gap-1 rounded-lg px-3 py-2 text-[15px] hover:text-fg-strong transition-colors ${section === e.name ? `text-fg-strong font-medium ${ACTIVE_BAR}` : 'text-fg-mid'}`}
                  >
                    {e.name}
                    <svg aria-hidden viewBox="0 0 12 12" className={`h-3 w-3 transition-transform ${open === e.name ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M3 4.5l3 3 3-3" /></svg>
                  </button>
                  {open === e.name && (
                    <div className="absolute left-0 top-full pt-2">
                      <ul className={`rounded-xl border border-[color:var(--menu-border)] bg-[var(--menu-panel)] shadow-[var(--menu-shadow)] p-2 ${e.items.some(i => i.note) ? 'w-[560px] grid grid-cols-2 gap-1' : 'w-56'}`}>
                        {e.items.map(i => (
                          <li key={i.href}>
                            <Link
                              href={i.href}
                              onClick={() => setOpen(null)}
                              aria-current={path === i.href ? 'page' : undefined}
                              className={`group block rounded-lg px-3 py-2.5 transition-colors hover:bg-[var(--menu-hover)] focus-visible:bg-[var(--menu-hover)] ${path === i.href ? 'bg-[var(--menu-current)] shadow-[inset_3px_0_0_var(--brand)]' : ''}`}
                            >
                              <span className={`block text-[14px] transition-colors group-hover:text-[color:var(--menu-hover-text)] group-focus-visible:text-[color:var(--menu-hover-text)] ${path === i.href ? 'text-[color:var(--menu-hover-text)] font-medium' : 'text-fg-strong'}`}>{i.name}</span>
                              {i.note && <span className="mt-0.5 block text-[12.5px] leading-snug text-fg-subtle">{i.note}</span>}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
              ) : (
                <Link
                  href={e.href!}
                  aria-current={section === e.name ? 'page' : undefined}
                  className={`relative block rounded-lg px-3 py-2 text-[15px] hover:text-fg-strong transition-colors ${section === e.name ? `text-fg-strong font-medium ${ACTIVE_BAR}` : 'text-fg-mid'}`}
                >
                  {e.name}
                </Link>
              )}
            </li>
          ))}
        </ul>

        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-brand liquid-glass-press rounded-full px-5 py-2.5 text-[14px] font-semibold text-white">
            Book a demo
          </a>
        </div>

        <div className="lg:hidden flex items-center gap-1 -mr-2">
        <ThemeToggle />
        <button
          type="button"
          className="p-2 text-fg-strong"
          onClick={() => setMobile(m => !m)}
          aria-label={mobile ? 'Close menu' : 'Open menu'}
          aria-expanded={mobile}
        >
          <svg aria-hidden viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8">
            {mobile ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        </div>
      </nav>

      {mobile && (
        <div className="lg:hidden border-t border-border bg-bg max-h-[calc(100vh-64px)] overflow-y-auto">
          <div className="px-4 sm:px-6 py-6 space-y-0">
            {NAV.map(e => (
              <div key={e.name}>
                {e.items ? (
                  <>
                    <p className={`pt-3 text-[13px] ${section === e.name ? 'text-[color:var(--menu-hover-text)] font-medium' : 'text-fg-subtle'}`}>{e.name}</p>
                    <ul className="mt-1 mb-2">
                      {e.items.map(i => (
                        <li key={i.href}>
                          <Link
                            href={i.href}
                            onClick={() => setMobile(false)}
                            aria-current={path === i.href ? 'page' : undefined}
                            className={`flex min-h-[44px] items-center gap-2 text-[17px] ${path === i.href ? 'text-[color:var(--menu-hover-text)] font-medium' : 'text-fg-strong'}`}
                          >
                            {path === i.href && <span aria-hidden className="h-4 w-[3px] rounded-full bg-brand" />}
                            {i.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <Link
                    href={e.href!}
                    onClick={() => setMobile(false)}
                    aria-current={section === e.name ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center gap-2 text-[17px] ${section === e.name ? 'text-[color:var(--menu-hover-text)] font-medium' : 'text-fg-strong'}`}
                  >
                    {section === e.name && <span aria-hidden className="h-4 w-[3px] rounded-full bg-brand" />}
                    {e.name}
                  </Link>
                )}
              </div>
            ))}
            <div className="flex flex-col gap-3 pt-2">
              <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="rounded-full bg-brand-fill px-5 py-3 text-center text-[15px] font-semibold text-brand-fg">Book a demo</a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
