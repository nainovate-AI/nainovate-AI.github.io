import type { Metadata } from 'next';
import { HeroBackdrop } from '@/components/ui/HeroBackdrop';
import { Container } from '@/components/ui/Container';
import JsonLd from '@/components/seo/JsonLd';
import { FAQ, FaqList } from '@/components/home/StartAndFaq';
import { BOOK_DEMO } from '@/components/home/content';

const DESCRIPTION = 'Straight answers to what buyers ask first: replacing systems, where data goes, which AI models, approvals, languages and how a pilot starts.';

export const metadata: Metadata = {
  title: 'Questions buyers ask first',
  description: DESCRIPTION,
  alternates: { canonical: '/faq/' },
  openGraph: { title: 'Questions buyers ask first | Nainovate', description: DESCRIPTION, url: 'https://nainovate.ai/faq/', images: ['/images/og-home.jpg'] },
};

/** The FAQ, moved off the home page so the home page stays short. */
export default function FaqPage() {
  // FAQPage markup lets search engines show the answers directly.
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map(f => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
  return (
    <main className="relative bg-bg">
      <JsonLd data={schema} />
      <section className="relative overflow-hidden pt-28 md:pt-40 pb-20 md:pb-28">
        <HeroBackdrop />
        <Container size="wide" className="relative">
          <div className="grid gap-8 lg:gap-12 lg:grid-cols-[1fr_1.6fr]">
            <div>
              <p className="text-[15px] text-fg-mid">FAQ</p>
              <h1 className="lt-ink-title mt-4 font-display text-[40px] leading-[1.05] sm:text-[52px] font-semibold tracking-[-0.03em] text-fg-strong">
                Questions buyers ask first
              </h1>
              <p className="mt-6 max-w-md text-[18px] leading-relaxed text-fg-mid">
                Straight answers to what comes up in the first conversation. Anything else, ask us directly.
              </p>
              <div className="hidden lg:block">
                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-brand liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white">
                    Book a demo
                  </a>
                  <a href="/contact/" className="liquid-glass liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-medium text-fg-strong">
                    Contact us
                  </a>
                </div>
              </div>
            </div>
            <div>
              <FaqList />
              {/* Phones: answers first, then the next step. */}
              <div className="lg:hidden">
                <div className="mt-10 flex flex-col sm:flex-row gap-3">
                  <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-brand liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white">
                    Book a demo
                  </a>
                  <a href="/contact/" className="liquid-glass liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-medium text-fg-strong">
                    Contact us
                  </a>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </main>
  );
}
