import { Container } from '@/components/ui/Container';
import { BOOK_DEMO } from './content';
import { SectionHead } from './SectionHead';

const START = [
  { k: 'Pick one decision', d: 'We sit with the people who make it today and map the data behind it.' },
  { k: 'Pilot it on your own data', d: 'A working command center on your systems, used by your team, before you commit further.' },
  { k: 'Grow team by team', d: 'Add watchlists, workflows and teams on the same platform. No new project each time.' },
];

/** The low-risk first step a buyer needs to see before booking a call. */
export function HowToStart() {
  return (
    <section id="start" className="py-20 md:py-28 border-t border-border scroll-mt-16">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr] items-start">
          <div>
            <SectionHead
              title="Start with one decision, not a transformation programme."
              lead="Many AI projects stall because they start too big. We start with the decision that costs you most when it is late."
            />
            <div className="mt-10 flex flex-col sm:flex-row sm:items-center gap-4">
              <a href={BOOK_DEMO} target="_blank" rel="noopener noreferrer" className="liquid-glass liquid-glass-brand liquid-glass-press inline-flex justify-center rounded-full px-7 py-3.5 text-[15px] font-semibold text-white">
                Book a demo
              </a>
              <a href="/faq/" className="text-[15px] text-fg-mid underline decoration-border-strong underline-offset-4 hover:text-fg-strong">
                Questions buyers ask first
              </a>
            </div>
          </div>
          <ol className="border-t border-border">
            {START.map((s, i) => (
              <li key={s.k} className="grid grid-cols-[3rem_1fr] border-b border-border py-7">
                <span className="font-display text-[22px] font-semibold tabular-nums text-fg-subtle">{i + 1}</span>
                <div>
                  <p className="font-display text-[22px] font-semibold text-fg-strong">{s.k}</p>
                  <p className="mt-2 text-[16px] leading-relaxed text-fg-mid">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}

export const FAQ = [
  {
    q: 'Do we need to replace our current systems?',
    a: 'No. Nainovate reads from what you already run: databases, ERP exports, spreadsheets, documents and any system with an API. Your systems stay the source of truth.',
  },
  {
    q: 'Where does our data go?',
    a: 'Where you choose. Our cloud keeps each organisation separate; a dedicated instance is yours alone; on-premises runs inside your data centre. With local models, nothing leaves your network.',
  },
  {
    q: 'Which AI models does it use?',
    a: 'Leading commercial models, with our key or yours, or open models on your own servers.',
  },
  {
    q: 'Is our data sent to the AI model provider?',
    a: 'Only if you choose a commercial model. Then the question and the passages needed to answer it go to that provider to produce the answer. With open models on your own servers, nothing leaves your network. You choose the model for each agent.',
  },
  {
    q: 'Who can see what?',
    a: 'Each person sees only the tasks and data their role is given. Each organisation’s data is kept separate, the credentials you give us are encrypted, and every answer and approval is recorded with who asked and who agreed.',
  },
  {
    q: 'Can the AI change our data on its own?',
    a: 'No. Reading and analysing can run on their own. Anything that changes data waits for a person to approve it, and every step is recorded in the audit trail.',
  },
  {
    q: 'Which languages does it work in?',
    a: 'Answers in English, Hindi, Telugu and Arabic today.',
  },
  {
    q: 'How long before we see something working?',
    a: 'The pilot is built on your own data and judged by your own team. We agree its scope and timeline with you in the first conversation.',
  },
];

/** The questions every sales call answers, as an accordion. Used by /faq. */
export function FaqList() {
  return (
    <div className="border-t border-border">
      {FAQ.map(f => (
        <details key={f.q} className="group border-b border-border">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-[17px] text-fg-strong [&::-webkit-details-marker]:hidden">
            {f.q}
            <svg aria-hidden viewBox="0 0 16 16" className="h-4 w-4 shrink-0 text-fg-subtle transition-transform group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 3v10M3 8h10" /></svg>
          </summary>
          <p className="pb-6 pr-10 text-[16px] leading-relaxed text-fg-mid">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
