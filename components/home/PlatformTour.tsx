'use client';

import { motion } from 'framer-motion';
import { useSafeReducedMotion } from './useSafeReducedMotion';
import { Container } from '@/components/ui/Container';
import { SectionHead } from './SectionHead';
import { AskVisual, ChartVisual, CommandVisual, CoordVisual, QueueVisual, RecVisual, TraceVisual, WatchVisual } from '@/components/visuals/ProductVisuals';

/*
 * The eight capabilities as a bento grid, each named by its result. Each tile
 * carries a small designed piece of interface with invented data, not a
 * screenshot, so no real workspace is shown. Tiles move only when someone
 * hovers them.
 */

export function PlatformTour() {
  return (
    <section id="platform" className="relative overflow-hidden py-20 md:py-28 border-t border-border bg-[var(--band)] scroll-mt-16">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 h-[520px] w-[620px] rounded-full blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(99,102,241,0.18), transparent)' }} />
      <div aria-hidden className="pointer-events-none absolute -right-40 bottom-0 h-[520px] w-[620px] rounded-full blur-3xl" style={{ background: 'radial-gradient(closest-side, rgba(45,212,191,0.10), transparent)' }} />
      <Container size="wide" className="relative">
        <SectionHead
          title="Eight capabilities. One decision platform."
          lead="Each works on its own. Together they take a signal from your data all the way to a recorded decision."
        />

        {/* Phones: one swipeable row of cards. From md up: the bento grid. */}
        <div className="mt-14 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-6 md:auto-rows-[minmax(260px,auto)] md:gap-4 md:overflow-visible md:px-0 md:pb-0">
          <Tile className="md:col-span-4 md:row-span-2" name="Know what changed overnight" line="A morning brief for every role: what changed, what is at risk, what needs a decision today.">
            <CommandVisual />
          </Tile>
          <Tile className="md:col-span-2" name="Answers, not searching" line="Ask in plain words and get the answer from your documents and tables, with the source.">
            <AskVisual />
          </Tile>
          <Tile className="md:col-span-2" name="No more daily manual checks" line="Your data is watched on a schedule, and you hear about a problem when it starts.">
            <WatchVisual />
          </Tile>
          <Tile className="md:col-span-3" name="Live numbers, not static sheets" line="Numbers from the systems you already run, always current, for each team and role.">
            <ChartVisual />
          </Tile>
          <Tile className="md:col-span-3" name="The next step, with the reason" line="Each problem comes with what to do next, why, and the evidence behind it.">
            <RecVisual />
          </Tile>
          <Tile className="md:col-span-2" name="AI does the first pass" line="Routine work is prepared by AI; a person reviews and decides.">
            <QueueVisual />
          </Tile>
          <Tile className="md:col-span-2" name="Every team does its part" line="When a decision needs several teams, each sees its part and owns it.">
            <CoordVisual />
          </Tile>
          <Tile className="md:col-span-2" name="Every action on record" line="What the AI saw, what it did and who agreed, kept for anyone to check.">
            <TraceVisual />
          </Tile>
        </div>
        <p className="mt-5 text-[13px] text-fg-subtle"><span className="md:hidden">Swipe for all eight. </span>Illustrations with sample data.</p>
      </Container>
    </section>
  );
}

function Tile({ name, line, className = '', children }: { name: string; line: string; className?: string; children: React.ReactNode }) {
  const reduce = useSafeReducedMotion();
  return (
    <motion.article
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ type: 'spring', stiffness: 260, damping: 22 }}
      className={`group relative flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border md:w-auto md:shrink border-white/10 bg-white/[0.035] p-6 backdrop-blur-xl transition-colors duration-300 hover:border-white/20 hover:bg-white/[0.06] ${className}`}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: 'radial-gradient(60% 50% at 50% 0%, rgba(99,102,241,0.16), transparent 70%)' }} />
      <div className="relative">
        <h3 className="font-display text-[20px] font-semibold tracking-[-0.01em] text-fg-strong">{name}</h3>
        <p className="mt-1.5 max-w-md text-[14.5px] leading-snug text-fg-mid">{line}</p>
      </div>
      <div className="relative mt-6 flex-1 min-h-0" aria-hidden>{children}</div>
    </motion.article>
  );
}
