'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSafeReducedMotion } from './useSafeReducedMotion';

type Scenario = {
  sector: string;
  source: string;
  signal: string;
  rank: string;
  recommend: string;
  decided: string;
  recorded: string;
};

/** Three invented cases: the same loop in three sectors. The first is the site's Kestrel Foods story (SH-2104). */
const SCENARIOS: Scenario[] = [
  {
    sector: 'Food distribution',
    source: 'Truck temperature sensors and the route plan',
    signal: 'Truck R-14 (shipment SH-2104) has crept to 9 °C against a 5 °C limit.',
    rank: 'Critical: 38 pallets of dairy for Harbour Mart, the largest customer.',
    recommend: 'Re-route to North DC, 25 minutes away, and hold the pallets for testing.',
    decided: 'Approved by the dispatch lead, Priya S., at 06:52.',
    recorded: 'Sensor trace, route change and approval kept for the quality audit.',
  },
  {
    sector: 'Packaging plant',
    source: 'Line counters and the shift plan',
    signal: 'Line 3 is running 12% below plan since 06:00.',
    rank: 'High: at this rate the shift misses the order due tomorrow.',
    recommend: 'Move the 10:00 changeover to Line 5 and send maintenance to the Line 3 sealer.',
    decided: 'Approved by the shift lead at 07:20.',
    recorded: 'Line data, plan, recommendation and approval saved together.',
  },
  {
    sector: 'Retail chain',
    source: 'Store sales and stock on hand',
    signal: 'Nine stores will run out of the top five snacks by Friday.',
    rank: 'High: the weekend is the busiest trading period.',
    recommend: 'Transfer stock from the two slowest stores and raise a reorder today.',
    decided: 'Approved by the category manager at 11:40.',
    recorded: 'Forecast, transfer and order linked to this week’s review.',
  },
];

const STEPS = [
  { key: 'signal', label: 'Signal', tone: 'signal' },
  { key: 'rank', label: 'Ranked', tone: 'signal' },
  { key: 'recommend', label: 'Recommended', tone: 'brand' },
  { key: 'decided', label: 'Decided', tone: 'decision' },
  { key: 'recorded', label: 'Recorded', tone: 'decision' },
] as const;

const DOT: Record<string, string> = {
  signal: 'bg-[var(--signal)] shadow-[0_0_0_4px_var(--signal-soft)]',
  brand: 'bg-brand shadow-[0_0_0_4px_var(--brand-soft)]',
  decision: 'bg-[var(--decision)] shadow-[0_0_0_4px_var(--decision-soft)]',
};

const PILL: Record<string, string> = {
  signal: 'bg-[var(--signal-soft)] text-[var(--signal)]',
  brand: 'bg-brand-soft text-[color:var(--brand-pill)]',
  decision: 'bg-[var(--decision-soft)] text-[var(--decision)]',
};

const STEP_MS = 1300;
const HOLD_MS = 3600;

/**
 * The page's one moving thing: a signal travels to a recorded decision,
 * step by step, then the next sector. Choosing a sector stops the loop.
 * With reduced motion every step shows at once and nothing advances.
 */
export function LiveDecision() {
  const reduce = useSafeReducedMotion();
  const [i, setI] = useState(0);
  const [step, setStep] = useState(0);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (reduce) { setStep(STEPS.length); return; }
    if (step < STEPS.length) {
      const t = setTimeout(() => setStep(s => s + 1), step === 0 ? 500 : STEP_MS);
      return () => clearTimeout(t);
    }
    if (!auto) return;
    const t = setTimeout(() => { setI(n => (n + 1) % SCENARIOS.length); setStep(0); }, HOLD_MS);
    return () => clearTimeout(t);
  }, [step, auto, reduce]);

  const s = SCENARIOS[i];
  const pick = (n: number) => { setAuto(false); setI(n); setStep(reduce ? STEPS.length : 0); };

  return (
    <div className="relative min-w-0 rounded-2xl border border-white/10 bg-bg shadow-[0_40px_120px_-30px_rgba(99,102,241,0.45)] ring-1 ring-brand/15">
      <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
        <div role="tablist" aria-label="Choose a sector" className="flex min-w-0 gap-1 overflow-x-auto">
          {SCENARIOS.map((x, n) => (
            <button
              key={x.sector}
              role="tab"
              aria-selected={n === i}
              onClick={() => pick(n)}
              className={`inline-flex min-h-[44px] sm:min-h-0 items-center whitespace-nowrap rounded-full px-3 py-1 text-[13px] transition-colors ${n === i ? 'liquid-glass text-fg-strong' : 'border border-transparent text-fg-subtle hover:text-fg-strong'}`}
            >
              {x.sector}
            </button>
          ))}
        </div>
        <span className="hidden sm:flex items-center gap-2 text-[12px] text-fg-subtle">
          <span className="relative flex h-2 w-2">
            {!reduce && auto && <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--decision)] opacity-60" />}
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--decision)]" />
          </span>
          {auto ? 'Example' : 'Paused'}
        </span>
      </div>

      <div className="px-5 pt-4 pb-5 sm:px-6" aria-live="polite">
        <p className="text-[12.5px] text-fg-subtle">Source: {s.source}</p>
        <ol className="relative mt-4">
          {/* The rail: amber where the signal enters, green where it is decided */}
          <span aria-hidden className="absolute left-[5px] top-2 bottom-2 w-px bg-gradient-to-b from-[var(--signal)] via-[var(--brand)] to-[var(--decision)] opacity-40" />
          {STEPS.map((st, n) => {
            const shown = n < step;
            return (
              <li key={st.key} className="relative pl-8 pb-4 last:pb-0 min-h-[52px]">
                <span aria-hidden className={`absolute left-0 top-[7px] h-[11px] w-[11px] rounded-full transition-all duration-500 ${shown ? DOT[st.tone] : 'bg-surface-2'}`} />
                <p className={`inline-flex rounded-full px-2.5 py-0.5 text-[12px] font-medium transition-colors duration-500 ${shown ? PILL[st.tone] : 'text-fg-subtle'}`}>{st.label}</p>
                <AnimatePresence mode="wait">
                  {shown && (
                    <motion.p
                      key={`${i}-${st.key}`}
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className={`mt-1.5 text-[15.5px] leading-snug ${st.key === 'signal' ? 'text-fg-strong font-medium' : 'text-fg-strong'}`}
                    >
                      {s[st.key]}
                    </motion.p>
                  )}
                </AnimatePresence>
                {st.key === 'recommend' && shown && step === 3 && !reduce && (
                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 inline-flex rounded-full bg-brand-fill px-3 py-1 text-[12.5px] font-semibold text-brand-fg"
                  >
                    Approve
                  </motion.span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
