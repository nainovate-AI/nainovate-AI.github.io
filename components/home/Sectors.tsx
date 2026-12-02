import { Container } from '@/components/ui/Container';
import { STORIES, type Story } from './content';
import { BrowserFrame } from './HomeHero';
import { SectionHead } from './SectionHead';
import { ShowMoreOnPhone } from './ShowMore';
import Link from 'next/link';
import { TryDemoButton } from '@/components/pages/solutions/TryDemoButton';

/** Only two demos exist. A sector without one is offered a walkthrough, never an unrelated demo. */
const SECTOR_DEMO: Record<string, { href: string; label: string }> = {
  Logistics: { href: '/demo/decision-nia', label: 'See it in the enterprise demo →' },
  Retail: { href: '/demo/decision-nia', label: 'See it in the enterprise demo →' },
  'Public services': { href: '/demo/public-sector', label: 'See it in the public-sector demo →' },
};
const LINK_CLASS = 'py-1.5 text-[14px] font-medium text-brand hover:underline underline-offset-4';

/** Wherever the data lives, the decision layer: each sector as one before-and-after. */
export function Sectors() {
  const featured = STORIES.filter(s => s.image);
  const rest = STORIES.filter(s => !s.image);

  return (
    <section id="sectors" className="lt-band-sky py-20 md:py-28 border-t border-border scroll-mt-16">
      <Container size="wide">
        <SectionHead
          title="Wherever your data lives, we add the decision layer."
          lead="The same platform, set up around each organisation’s own data, people and language. The examples are illustrative."
        />

        {featured.length > 0 && (
        <div className="mt-16 space-y-20">
            {featured.map((s, i) => (
              <article key={s.title} className="grid gap-10 lg:grid-cols-[1fr_1.4fr] items-center">
                <div className={i % 2 ? 'lg:order-2' : ''}><StoryText s={s} /></div>
                <BrowserFrame>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.image} alt={s.alt} className="block w-full h-auto" loading="lazy" />
                </BrowserFrame>
              </article>
            ))}
          </div>
        )}

        <div className={`${featured.length ? 'mt-20' : 'mt-14'} border-t border-border`}>
          <ShowMoreOnPhone initial={3} label="Show {n} more sectors">
          {rest.map(s => (
            <article key={s.title} className="grid gap-6 border-b border-border py-10 lg:grid-cols-[1fr_1.4fr]">
              <div>
                <p className="text-[14px] text-[var(--signal)]">{s.sector}</p>
                <h3 className="mt-2 font-display text-[24px] leading-tight font-semibold tracking-[-0.02em] text-fg-strong">{s.title}</h3>
                <p className="mt-2 text-[14px] text-fg-subtle">{s.who}</p>
              </div>
              <BeforeAfter s={s} />
            </article>
          ))}
          </ShowMoreOnPhone>
        </div>
      </Container>
    </section>
  );
}

function StoryText({ s }: { s: Story }) {
  return (
    <div>
      <p className="text-[14px] text-[var(--signal)]">{s.sector}</p>
      <h3 className="mt-2 font-display text-[30px] leading-[1.1] font-semibold tracking-[-0.025em] text-fg-strong">{s.title}</h3>
      <p className="mt-3 text-[14px] text-fg-subtle">{s.who}</p>
      <div className="mt-8"><BeforeAfter s={s} /></div>
    </div>
  );
}

function BeforeAfter({ s }: { s: Story }) {
  return (
    <div>
      <dl className="grid gap-6 sm:grid-cols-2">
        <div className="lt-before">
          <dt className="text-[14px] text-fg-subtle">Before</dt>
          <dd className="mt-1.5 text-[16px] leading-relaxed text-fg-mid">{s.before}</dd>
        </div>
        <div className="lt-after">
          <dt className="text-[14px] text-[var(--decision)]">With Nainovate</dt>
          <dd className="mt-1.5 text-[16px] leading-relaxed text-fg-strong">{s.after}</dd>
          <dd className="mt-3">
            {SECTOR_DEMO[s.sector] ? (
              <TryDemoButton href={SECTOR_DEMO[s.sector].href} label={SECTOR_DEMO[s.sector].label} className={LINK_CLASS} />
            ) : (
              <Link href="/contact" className={`inline-block ${LINK_CLASS}`}>Ask for a walkthrough in your sector →</Link>
            )}
          </dd>
        </div>
      </dl>
    </div>
  );
}
