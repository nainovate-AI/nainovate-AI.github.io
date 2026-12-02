'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useSafeReducedMotion } from './useSafeReducedMotion';

/*
 * A designed operations view for the hero. Not a screenshot: every name and
 * number is invented ("Kestrel Foods"), so no customer or real workspace is
 * shown. It leans back at rest, comes forward and follows the pointer on
 * hover, and a new signal arrives every few seconds.
 */

type Signal = { id: number; tone: 'signal' | 'decision'; area: string; title: string; impact: string; action: string };

const FEED: Omit<Signal, 'id' | 'tone'>[] = [
  { area: 'Cold chain', title: 'Truck R-14 (SH-2104) at 9 °C against a 5 °C limit', impact: '38 pallets', action: 'Re-route' },
  { area: 'Logistics', title: 'Two routes running 40 min late since 06:00', impact: '18 stores', action: 'Approve' },
  { area: 'Finance', title: 'Supplier invoice does not match purchase order', impact: '₹4.2 L', action: 'Hold' },
  { area: 'Retail', title: 'Fast movers will stock out in 9 stores by Friday', impact: '₹31 L sales', action: 'Reorder' },
  { area: 'Service', title: 'Three enterprise accounts raised the same fault', impact: '₹62 L renewal', action: 'Escalate' },
];

const KPIS = [
  { label: 'Signals today', value: 14, suffix: '' },
  { label: 'Decided', value: 9, suffix: '' },
  { label: 'Value protected', value: 1.8, suffix: ' Cr', prefix: '₹', decimals: 1 },
  { label: 'Median time to decide', value: 38, suffix: ' min' },
];

export function GlassDashboard() {
  const reduce = useSafeReducedMotion();
  // The tilt needs a mouse to straighten it: phones and tablets get it flat.
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px) and (pointer: fine)');
    const set = () => setWide(mq.matches);
    set(); mq.addEventListener('change', set);
    return () => mq.removeEventListener('change', set);
  }, []);
  const ref = useRef<HTMLDivElement>(null);

  // Pointer position inside the card, -0.5 … 0.5, eased.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 120, damping: 18 });
  const sy = useSpring(my, { stiffness: 120, damping: 18 });
  // 0 at rest (leaning back), 1 on hover (facing the reader, following the pointer).
  const hv = useSpring(0, { stiffness: 110, damping: 20 });
  const rotX = useTransform([sy, hv], ([y, h]: number[]) => 16 * (1 - h) - y * 6 * h);
  const rotY = useTransform([sx, hv], ([x, h]: number[]) => -6 * (1 - h) + x * 8 * h);
  const scale = useTransform(hv, [0, 1], [0.97, 1.01]);

  const onMove = (e: React.MouseEvent) => {
    const r = ref.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <div className="relative" style={{ perspective: '2200px' }}>
      {/* Colour behind the glass: without it, glass reads as grey */}
      <div aria-hidden className="pointer-events-none absolute inset-x-[-6%] -top-10 bottom-[-12%]">
        <Blob className="left-[4%] top-[10%] h-[60%] w-[42%]" color="var(--gdb-1, rgba(99,102,241,0.55))" delay={0} reduce={!!reduce} />
        <Blob className="right-[2%] top-[0%] h-[55%] w-[40%]" color="var(--gdb-2, rgba(168,85,247,0.45))" delay={2} reduce={!!reduce} />
        <Blob className="left-[30%] bottom-[0%] h-[50%] w-[40%]" color="var(--gdb-3, rgba(45,212,191,0.30))" delay={4} reduce={!!reduce} />
        <Blob className="right-[18%] bottom-[8%] h-[30%] w-[22%]" color="var(--gdb-4, rgba(242,179,61,0.28))" delay={1} reduce={!!reduce} />
      </div>

      <motion.div
        ref={ref}
        onMouseEnter={() => hv.set(1)}
        onMouseLeave={() => { hv.set(0); mx.set(0); my.set(0); }}
        onMouseMove={onMove}
        style={reduce || !wide ? undefined : { rotateX: rotX, rotateY: rotY, scale, transformStyle: 'preserve-3d' }}
        className="ink-adapt ink-frame lt-console relative origin-bottom rounded-[22px] border border-white/15 bg-white/[0.05] p-2 shadow-[0_60px_160px_-40px_rgba(79,70,229,0.75)] backdrop-blur-2xl"
        role="img"
        aria-label="Illustration of an operations view with sample data: today's summary, key numbers and signals waiting for a decision"
      >
        <div className="lt-console-inner rounded-2xl border border-white/10 bg-[rgba(8,9,20,0.55)] overflow-hidden">
          <TopBar />
          <div className="grid grid-cols-1 md:grid-cols-[180px_1fr]">
            <Sidebar />
            <div className="p-4 md:p-6 space-y-4 min-w-0">
              <Brief />
              <Kpis reduce={!!reduce} />
              <div className="grid gap-4 lg:grid-cols-[1.5fr_1fr]">
                <Feed reduce={!!reduce} />
                <Trend reduce={!!reduce} />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
      <p className="mt-5 text-center text-[13px] text-fg-subtle">Illustration with sample data.</p>
    </div>
  );
}

function Blob({ className, color, delay, reduce }: { className: string; color: string; delay: number; reduce: boolean }) {
  return (
    <motion.div
      className={`absolute rounded-full blur-3xl ${className}`}
      style={{ background: `radial-gradient(closest-side, ${color}, transparent)` }}
      animate={reduce ? undefined : { x: [0, 30, -20, 0], y: [0, -20, 15, 0], scale: [1, 1.08, 0.96, 1] }}
      transition={{ duration: 16, delay, repeat: Infinity, ease: 'easeInOut' }}
    />
  );
}

const glass = 'rounded-xl border border-white/10 bg-white/[0.045] backdrop-blur-xl';

function TopBar() {
  return (
    <div className="lt-topbar flex items-center justify-between border-b border-white/10 px-4 h-11">
      <div className="flex items-center gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
      </div>
      <p className="text-[12px] text-white/60">Kestrel Foods · Today&apos;s operations</p>
      <span className="h-6 w-6 rounded-full bg-gradient-to-br from-indigo-400 to-fuchsia-400" />
    </div>
  );
}

/** The navigation as shapes only: it reads as a real app without naming the product's menu (owner review, 2026-11-20). */
function Sidebar() {
  const widths = ['w-24', 'w-16', 'w-20', 'w-14', 'w-24', 'w-16', 'w-12'];
  return (
    <div aria-hidden className="lt-sidebar hidden md:block border-r border-white/10 py-4 px-3 space-y-1">
      {widths.map((w, i) => (
        <div key={i} className={`flex items-center gap-2.5 rounded-lg px-2 py-2.5 ${i === 0 ? 'lt-side-active bg-indigo-500/25' : ''}`}>
          <span className={`h-3.5 w-3.5 shrink-0 rounded-[4px] ${i === 0 ? 'bg-indigo-300' : 'bg-white/20'}`} />
          <span className={`h-2 rounded-full ${w} ${i === 0 ? 'bg-white/70' : 'bg-white/15'}`} />
        </div>
      ))}
    </div>
  );
}

function Brief() {
  return (
    <div className={`${glass} lt-brief relative overflow-hidden p-4 md:p-5`}>
      <div aria-hidden className="lt-brief-wash absolute inset-0 bg-gradient-to-r from-indigo-500/20 via-fuchsia-500/10 to-transparent" />
      <div className="relative flex items-start gap-3">
        <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-400 to-fuchsia-500 text-white text-[14px]">✦</span>
        <div className="min-w-0">
          <p className="text-[11.5px] text-indigo-200/80">Morning brief · 08:30</p>
          <p className="mt-1 text-[15px] md:text-[17px] font-semibold text-white leading-snug">Good morning, Priya. 4 signals need a decision before noon.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {['Cold-chain breach', 'Late routes', 'Invoice mismatch'].map(t => (
              <span key={t} className="rounded-full border border-white/15 bg-white/[0.06] px-2.5 py-1 text-[11.5px] text-white/80">{t}</span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function Kpis({ reduce }: { reduce: boolean }) {
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
      {KPIS.map((k, i) => (
        <div key={k.label} className={`${glass} lt-kpi lt-kpi-${i} p-3.5`}>
          <p className="text-[11.5px] text-white/55">{k.label}</p>
          <p className="mt-1.5 text-[20px] md:text-[24px] font-semibold tabular-nums text-white">
            {k.prefix}<Count to={k.value} decimals={k.decimals ?? 0} reduce={reduce} />{k.suffix}
          </p>
        </div>
      ))}
    </div>
  );
}

function Count({ to, decimals, reduce }: { to: number; decimals: number; reduce: boolean }) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (reduce) { setV(to); return; }
    let raf = 0; const t0 = performance.now();
    const step = (t: number) => {
      const p = Math.min(1, (t - t0) / 1400);
      setV(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [to, reduce]);
  return <>{v.toFixed(decimals)}</>;
}

function Feed({ reduce }: { reduce: boolean }) {
  const [items, setItems] = useState<Signal[]>(() =>
    FEED.slice(0, 3).map((f, i) => ({ ...f, id: i, tone: i === 2 ? 'decision' : 'signal' })),
  );
  const next = useRef(3);

  useEffect(() => {
    if (reduce) return;
    // A new signal arrives at the top; the oldest open one is approved.
    const t = setInterval(() => {
      setItems(cur => {
        const f = FEED[next.current % FEED.length];
        const id = next.current++;
        const aged = cur.map((s, i) => (i === 1 ? { ...s, tone: 'decision' as const } : s));
        return [{ ...f, id, tone: 'signal' as const }, ...aged].slice(0, 3);
      });
    }, 3800);
    return () => clearInterval(t);
  }, [reduce]);

  return (
    <div className={`${glass} lt-panel min-w-0 p-3.5 md:p-4`}>
      <div className="flex items-center justify-between">
        <p className="text-[12.5px] font-medium text-white">Needs a decision</p>
        <span className="rounded-full bg-[var(--signal-soft)] px-2 py-0.5 text-[11px] text-[var(--signal)]">Live</span>
      </div>
      <ul className="mt-3 space-y-2">
        <AnimatePresence initial={false} mode="popLayout">
          {items.map(s => (
            <motion.li
              key={s.id}
              layout
              initial={{ opacity: 0, y: -14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className={`lt-item lt-item-${s.tone} flex items-center gap-3 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2.5`}
            >
              <span className={`h-2 w-2 shrink-0 rounded-full ${s.tone === 'signal' ? 'bg-[var(--signal)] shadow-[0_0_0_4px_var(--signal-soft)]' : 'bg-[var(--decision)] shadow-[0_0_0_4px_var(--decision-soft)]'}`} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-[12.5px] text-white">{s.title}</p>
                <p className="text-[11px] text-white/60">{s.area} · {s.impact}</p>
              </div>
              {s.tone === 'signal' ? (
                <span className="lt-action shrink-0 rounded-md bg-indigo-600 px-2.5 py-1 text-[11px] font-semibold text-white">{s.action}</span>
              ) : (
                <span className="shrink-0 rounded-md bg-[var(--decision-soft)] px-2.5 py-1 text-[11px] font-semibold text-[var(--decision)]">Approved</span>
              )}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  );
}

function Trend({ reduce }: { reduce: boolean }) {
  const pts = [38, 42, 40, 47, 45, 52, 50, 58, 55, 63, 61, 70];
  const w = 300, h = 110;
  const d = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${(i / (pts.length - 1)) * w},${h - (p / 80) * h}`).join(' ');
  return (
    <div className={`${glass} lt-panel p-3.5 md:p-4 hidden lg:block`}>
      <p className="text-[12.5px] font-medium text-white">Decisions on time</p>
      <p className="text-[11px] text-white/60">Last 12 weeks</p>
      <svg viewBox={`0 0 ${w} ${h}`} className="mt-3 w-full h-[110px]" preserveAspectRatio="none" aria-hidden>
        <defs>
          <linearGradient id="gd-fill" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0%" stopColor="var(--gd-trend, rgb(61,214,140))" stopOpacity="0.35" />
            <stop offset="100%" stopColor="var(--gd-trend, rgb(61,214,140))" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${d} L${w},${h} L0,${h} Z`} fill="url(#gd-fill)" />
        <motion.path
          d={d}
          fill="none"
          stroke="var(--gd-trend, rgb(61,214,140))"
          strokeWidth="2.2"
          initial={reduce ? false : { pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut' }}
        />
      </svg>
    </div>
  );
}
