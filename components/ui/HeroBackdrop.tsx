/**
 * The home hero's backdrop for every page's first screen: a soft indigo glow
 * and a fading dot grid. Colours come from CSS (.hero-glow, .hero-grid), so
 * they follow the theme: indigo on black, lavender with grey dots on white.
 * `align` puts the glow behind a centred or a left-aligned headline.
 */
export function HeroBackdrop({ align = 'left' }: { align?: 'left' | 'center' }) {
  return (
    <>
      <div
        aria-hidden
        className={`hero-glow pointer-events-none absolute top-0 h-[640px] w-[1100px] rounded-full blur-3xl ${
          align === 'center' ? 'left-1/2 -translate-x-1/2' : '-left-[260px] md:-left-[160px]'
        }`}
      />
      <div aria-hidden className="hero-glow-2 pointer-events-none absolute -right-[200px] top-10 h-[520px] w-[760px] rounded-full blur-3xl" />
      {/* Light theme only: daylight colour washes instead of the dot grid. */}
      <div aria-hidden className="lt-aurora pointer-events-none absolute inset-x-0 top-0 h-[640px]" />
      <div aria-hidden className={`hero-grid pointer-events-none absolute inset-0 ${align === 'left' ? 'hero-grid-left' : ''}`} />
    </>
  );
}
