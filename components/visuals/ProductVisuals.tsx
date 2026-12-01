/*
 * Designed product visuals with invented data ("Kestrel Foods", the fictional food distributor used across the site). The site
 * shows these instead of screenshots, so no real workspace, customer or
 * screen layout is published. The small pieces fill the home bento tiles;
 * ProductVisual frames one of them as a full screen for the inner pages.
 */

export type VisualKind =
  | 'command-center' | 'dashboard' | 'ask' | 'watchlist'
  | 'recommendations' | 'workflow' | 'coordination' | 'trace';

const glass = 'rounded-lg border border-white/10 bg-white/[0.05]';

/*
 * Titles say what the screen is for, never the product's menu names, and the
 * navigation is drawn as shapes only: the site shows what the product does
 * without revealing the application's layout (owner, 2026-12-03; same rule as
 * the home hero, 2026-11-20).
 */
const SCREEN_NAME: Record<VisualKind, string> = {
  'command-center': 'Today’s operations', dashboard: 'This week’s numbers', ask: 'A question, answered with sources',
  watchlist: 'Checks that run every morning', recommendations: 'A suggested next step', workflow: 'Cases waiting for review',
  coordination: 'One response across teams', trace: 'Why it happened, and who agreed',
};
const NAV_WIDTHS = ['w-20', 'w-14', 'w-10', 'w-16', 'w-20', 'w-12', 'w-16', 'w-10'];
const NAV: VisualKind[] = ['command-center', 'dashboard', 'ask', 'watchlist', 'recommendations', 'workflow', 'coordination', 'trace'];

/** One screen, framed as the product, for pages that explain a capability. */
export function ProductVisual({ kind, label }: { kind: VisualKind; label: string }) {
  const Body = BODY[kind];
  return (
    <div className="ink-adapt relative" role="img" aria-label={label}>
      <div aria-hidden className="pointer-events-none absolute -inset-8 rounded-[40px] blur-3xl" style={{ background: 'radial-gradient(60% 60% at 30% 30%, rgba(99,102,241,0.30), transparent 70%), radial-gradient(50% 50% at 80% 80%, rgba(45,212,191,0.14), transparent 70%)' }} />
      <div className="ink-frame relative rounded-[18px] border border-white/15 bg-white/[0.05] p-1.5 shadow-[0_40px_120px_-40px_rgba(79,70,229,0.7)] backdrop-blur-2xl">
        <div className="overflow-hidden rounded-xl border border-white/10 bg-[rgba(8,9,20,0.7)]" aria-hidden>
          <div className="flex items-center justify-between border-b border-white/10 px-4 h-10">
            <div className="flex gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" /><span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            </div>
            <p className="text-[11.5px] text-white/60">Kestrel Foods · {SCREEN_NAME[kind]}</p>
            <span className="h-5 w-5 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400" />
          </div>
          <div className="grid grid-cols-[44px_1fr] sm:grid-cols-[150px_1fr]">
            <div className="border-r border-white/10 py-3 px-1.5 sm:px-2.5 space-y-1">
              {NAV.map((n, i) => (
                <div key={n} className={`flex items-center gap-2 rounded-md px-2 py-2 ${n === kind ? 'bg-indigo-500/25' : ''}`}>
                  <span className={`h-3 w-3 shrink-0 rounded-[3px] ${n === kind ? 'bg-indigo-300' : 'bg-white/20'}`} />
                  <span className={`hidden sm:block h-1.5 rounded-full ${NAV_WIDTHS[i]} ${n === kind ? 'bg-white/70' : 'bg-white/15'}`} />
                </div>
              ))}
            </div>
            <div className="min-w-0 p-4 sm:p-5">
              <p className="mb-4 text-[15px] font-semibold text-white">{SCREEN_NAME[kind]}</p>
              <Body />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---- the pieces ---- */

export function CommandVisual() {
  const rows = [
    { t: 'Truck R-14 at 9 °C, limit 5 °C', s: 'Cold chain · SH-2104 · 38 pallets', tone: 'signal', a: 'Re-route' },
    { t: 'Fast movers will stock out in 9 stores', s: 'Retail · by Friday', tone: 'signal', a: 'Reorder' },
    { t: 'Invoice does not match its purchase order', s: 'Finance · ₹4.2 L', tone: 'decision', a: 'Approved' },
  ];
  return (
    <div className="h-full space-y-3">
      <div className={`${glass} relative overflow-hidden p-4`}>
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/25 via-fuchsia-500/10 to-transparent" />
        <p className="relative text-[11.5px] text-indigo-200/80">Morning brief · 08:30</p>
        <p className="relative mt-1 text-[16px] font-semibold text-white">4 signals need a decision before noon.</p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {[['Signals', '14'], ['Decided', '9'], ['Protected', '₹1.8 Cr']].map(([k, v]) => (
          <div key={k} className={`${glass} p-3`}>
            <p className="text-[11px] text-white/60">{k}</p>
            <p className="mt-1 whitespace-nowrap text-[16px] sm:text-[20px] font-semibold text-white tabular-nums">{v}</p>
          </div>
        ))}
      </div>
      <ul className="space-y-2">
        {rows.map(r => (
          <li key={r.t} className={`${glass} flex items-center gap-3 px-3 py-2.5 transition-transform duration-300 group-hover:translate-x-1`}>
            <span className={`h-2 w-2 shrink-0 rounded-full ${r.tone === 'signal' ? 'bg-[var(--signal)]' : 'bg-[var(--decision)]'}`} />
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] leading-snug text-white sm:truncate">{r.t}</p>
              <p className="text-[11px] text-white/60">{r.s}</p>
            </div>
            <span className={`shrink-0 rounded-md px-2.5 py-1 text-[11px] font-semibold ${r.tone === 'signal' ? 'bg-indigo-600 text-white' : 'bg-[var(--decision-soft)] text-[var(--decision)]'}`}>{r.a}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AskVisual() {
  return (
    <div className="space-y-2.5">
      <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-indigo-500/80 px-3.5 py-2 text-[12.5px] text-white">Why were deliveries late last week?</div>
      <div className={`${glass} max-w-[95%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[12.5px] text-white/85`}>
        One loading bay at North DC was closed on Thursday, and 40 orders waited for a free truck.
        <div className="mt-2 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">Order register</span>
          <span className="rounded-full bg-white/10 px-2 py-0.5 text-[11px] text-white/60">Dispatch log</span>
        </div>
      </div>
    </div>
  );
}

function AskScreen() {
  return (
    <div className="space-y-4">
      <AskVisual />
      <div className="ml-auto w-fit max-w-[90%] rounded-2xl rounded-br-sm bg-indigo-500/80 px-3.5 py-2 text-[12.5px] text-white">Which orders are still waiting?</div>
      <div className={`${glass} max-w-[95%] rounded-2xl rounded-bl-sm px-3.5 py-2.5 text-[12.5px] text-white/85`}>
        12 orders, all for two customers. Both are on tomorrow&apos;s 05:30 run.
      </div>
      <div className={`${glass} flex items-center justify-between rounded-full px-4 py-2.5 text-[12px] text-white/55`}>
        Ask anything about your business<span className="rounded-full bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white">Ask</span>
      </div>
    </div>
  );
}

export function WatchVisual() {
  const rows = [['Cold-chain temps', 82], ['Store stock cover', 64], ['Supplier invoices', 41]] as const;
  return (
    <ul className="space-y-3">
      {rows.map(([k, v]) => (
        <li key={k}>
          <div className="flex justify-between text-[12px]"><span className="text-white/80">{k}</span><span className="text-white/60 tabular-nums">{v}</span></div>
          <div className="mt-1.5 h-1.5 rounded-full bg-white/10">
            <div className="h-full rounded-full" style={{ width: `${v}%`, background: v > 70 ? 'var(--signal)' : v > 50 ? 'var(--brand)' : 'var(--decision)' }} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function WatchScreen() {
  const rows = [
    ['Cold-chain temperatures', 'Every 5 min', 'Signal raised', 'signal'],
    ['Delivery delays by route', 'Every hour', 'Signal raised', 'signal'],
    ['Supplier invoices', 'Daily 07:00', 'All clear', 'decision'],
    ['Store stock cover', 'Daily 06:00', 'All clear', 'decision'],
  ];
  return (
    <div className="space-y-4">
      <WatchVisual />
      <ul className="space-y-2">
        {rows.map(([n, f, st, tone]) => (
          <li key={n} className={`${glass} flex items-center justify-between gap-3 px-3 py-2.5 text-[12px]`}>
            <span className="text-white/85 truncate">{n}</span>
            <span className="hidden sm:inline text-white/60">{f}</span>
            <span className={`rounded-full px-2 py-0.5 text-[11px] ${tone === 'signal' ? 'bg-[var(--signal-soft)] text-[var(--signal)]' : 'bg-[var(--decision-soft)] text-[var(--decision)]'}`}>{st}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ChartVisual() {
  const bars = [42, 55, 48, 63, 58, 71, 66, 78, 74, 86];
  return (
    <div className="flex h-[150px] items-end gap-2">
      {bars.map((b, i) => (
        <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-indigo-500/40 to-indigo-400 origin-bottom transition-transform duration-500 group-hover:scale-y-110" style={{ height: `${b}%`, transitionDelay: `${i * 30}ms` }} />
      ))}
    </div>
  );
}

function DashboardScreen() {
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[['Output', '94%'], ['On-time', '91%'], ['Stock cover', '6.2 d'], ['Open signals', '5']].map(([k, v]) => (
          <div key={k} className={`${glass} p-3`}><p className="text-[11px] text-white/60">{k}</p><p className="mt-1 text-[18px] font-semibold text-white">{v}</p></div>
        ))}
      </div>
      <div className={`${glass} p-4`}><p className="mb-3 text-[12px] text-white/70">Output by week</p><ChartVisual /></div>
    </div>
  );
}

export function RecVisual() {
  return (
    <div className={`${glass} p-4`}>
      <p className="text-[11px] text-[var(--signal)]">Critical · Cold chain</p>
      <p className="mt-1 text-[14px] font-medium text-white">Re-route R-14 to North DC and hold the pallets</p>
      <p className="mt-1.5 text-[12px] text-white/55">SH-2104 is at 9 °C against a 5 °C limit; North DC is 25 minutes away.</p>
      <div className="mt-3 flex gap-2">
        <span className="rounded-md bg-indigo-600 px-3 py-1.5 text-[11.5px] font-semibold text-white transition-shadow duration-300 group-hover:shadow-[0_0_24px_rgba(99,102,241,0.7)]">Approve</span>
        <span className="rounded-md border border-white/15 px-3 py-1.5 text-[11.5px] text-white/70">Assign</span>
      </div>
    </div>
  );
}

function RecScreen() {
  return (
    <div className="space-y-3">
      <RecVisual />
      {[['Medium · Finance', 'Hold the invoice that does not match its order'], ['Medium · Retail', 'Transfer stock from two slow stores']].map(([tag, t]) => (
        <div key={t} className={`${glass} flex items-center justify-between gap-3 p-3.5`}>
          <div className="min-w-0"><p className="text-[11px] text-[#a5a8ff]">{tag}</p><p className="mt-0.5 truncate text-[13px] text-white">{t}</p></div>
          <span className="shrink-0 rounded-md border border-white/15 px-2.5 py-1 text-[11px] text-white/70">Review</span>
        </div>
      ))}
    </div>
  );
}

export function QueueVisual() {
  return (
    <ul className="space-y-2">
      {[['Claim · CN-0912', 92], ['Invoice · INV-4471', 74], ['Supplier · Orion Dairy', 58]].map(([k, v]) => (
        <li key={k as string} className={`${glass} flex items-center justify-between px-3 py-2 text-[12px]`}>
          <span className="text-white/80">{k}</span>
          <span className="rounded-full bg-[var(--decision-soft)] px-2 py-0.5 text-[11px] text-[var(--decision)]">Match {v}%</span>
        </li>
      ))}
    </ul>
  );
}

function QueueScreen() {
  return (
    <div className="space-y-3">
      <div className="flex gap-2 text-[11px]">
        {['Pending 8', 'In review 3', 'Needs info 2'].map((t, i) => (
          <span key={t} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-indigo-500/30 text-white' : 'bg-white/10 text-white/60'}`}>{t}</span>
        ))}
      </div>
      <QueueVisual />
      <div className={`${glass} p-3.5 text-[12px] text-white/70`}>
        <p className="text-white">First pass on claim CN-0912</p>
        <p className="mt-1">Delivery log, temperature trace and store photos present. Matches SH-2104. One signature missing.</p>
        <div className="mt-3 flex gap-2"><span className="rounded-md bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white">Start review</span></div>
      </div>
    </div>
  );
}

export function CoordVisual() {
  const teams = [['Operations', 95, 'bg-indigo-400'], ['Quality', 85, 'bg-fuchsia-400'], ['Finance', 70, 'bg-teal-400']] as const;
  return (
    <ul className="space-y-3">
      {teams.map(([t, p, c]) => (
        <li key={t} className="flex items-center gap-3">
          <span className={`h-7 w-7 shrink-0 rounded-full ${c} opacity-80`} />
          <div className="flex-1">
            <p className="text-[12px] text-white/80">{t}</p>
            <div className="mt-1 h-1.5 rounded-full bg-white/10"><div className={`h-full rounded-full ${c}`} style={{ width: `${p}%` }} /></div>
          </div>
        </li>
      ))}
    </ul>
  );
}

function CoordScreen() {
  return (
    <div className="space-y-4">
      <div className={`${glass} p-3.5`}>
        <p className="text-[11px] text-[var(--signal)]">Active · 85% done</p>
        <p className="mt-0.5 text-[13.5px] text-white">Recover shipment SH-2104 for Harbour Mart</p>
      </div>
      <CoordVisual />
    </div>
  );
}

export function TraceVisual() {
  const steps = [['Signal raised', 'var(--signal)', '06:40'], ['Recommendation', 'var(--brand)', '06:41'], ['Approved by Priya S., dispatch', 'var(--decision)', '06:52']];
  return (
    <ol className="relative space-y-3 pl-5">
      <span className="absolute left-[5px] top-1 bottom-1 w-px bg-white/15" />
      {steps.map(([t, c, time]) => (
        <li key={t} className="relative flex items-center justify-between text-[12px]">
          <span className="absolute -left-5 top-1 h-[11px] w-[11px] rounded-full" style={{ background: c }} />
          <span className="text-white/80">{t}</span>
          <span className="text-white/60 tabular-nums">{time}</span>
        </li>
      ))}
    </ol>
  );
}

function TraceScreen() {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2 text-[11px]">
        {['Decision log', 'Audit trail', 'Sources used'].map((t, i) => (
          <span key={t} className={`rounded-full px-2.5 py-1 ${i === 0 ? 'bg-indigo-500/30 text-white' : 'bg-white/10 text-white/60'}`}>{t}</span>
        ))}
      </div>
      <TraceVisual />
      <div className={`${glass} p-3.5 text-[12px] text-white/70`}>
        <p className="text-white">Evidence kept with this decision</p>
        <p className="mt-1">Truck R-14 temperature readings 06:00–06:40, route plan, recommendation text, approver and time.</p>
      </div>
    </div>
  );
}

const BODY: Record<VisualKind, () => React.ReactElement> = {
  'command-center': CommandVisual, dashboard: DashboardScreen, ask: AskScreen, watchlist: WatchScreen,
  recommendations: RecScreen, workflow: QueueScreen, coordination: CoordScreen, trace: TraceScreen,
};
