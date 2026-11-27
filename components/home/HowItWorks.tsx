import { Container } from '@/components/ui/Container';
import { SectionHead } from './SectionHead';

const SOURCES = ['ERP and SQL databases', 'Spreadsheets and exports', 'Documents and PDFs', 'Tickets and email', 'Cameras and sensors', 'Any system with an API'];
const LOOP = [
  { k: 'Watch', d: 'Agents read your data on a schedule.', tone: 'var(--signal)' },
  { k: 'Rank', d: 'What matters most, for whom, by when.', tone: 'var(--signal)' },
  { k: 'Recommend', d: 'The next step, with its evidence.', tone: 'var(--brand)' },
  { k: 'Approve and act', d: 'A person approves; then alerts, tickets and emails go out.', tone: 'var(--decision)' },
  { k: 'Coordinate', d: 'Every team that must act, in one place.', tone: 'var(--decision)' },
  { k: 'Record', d: 'Every step kept and auditable.', tone: 'var(--decision)' },
];
const PEOPLE = ['Leaders read a daily brief', 'Managers approve actions', 'Teams receive assigned work', 'Auditors get the full record'];

/** Your systems, the loop we add, the people who act. A real sequence, so it is numbered. */
export function HowItWorks() {
  return (
    <section className="py-20 md:py-28 border-t border-border">
      <Container size="wide">
        <SectionHead
          title="Keep your systems. Add the layer that decides."
          lead="No rip-and-replace. Nainovate connects to what you run today and closes the loop from signal to decision to action to proof."
        />

        <div className="mt-14 space-y-10">
          <Row label="Connects to what you already run" items={SOURCES} />
          <ol className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-3 lg:grid-cols-6">
            {LOOP.map((s, i) => (
              <li key={s.k} className="bg-bg-elevated p-4 sm:p-6">
                <span className="block h-1 w-8 rounded-full" style={{ background: s.tone }} />
                <p className="mt-5 text-[13px] tabular-nums text-fg-subtle">Step {i + 1}</p>
                <p className="mt-1 font-display text-[21px] font-semibold text-fg-strong">{s.k}</p>
                <p className="mt-2 text-[15px] leading-snug text-fg-mid">{s.d}</p>
              </li>
            ))}
          </ol>
          <Row label="So that" items={PEOPLE} />
        </div>
      </Container>
    </section>
  );
}

function Row({ label, items }: { label: string; items: string[] }) {
  return (
    <div className="grid gap-3 lg:grid-cols-[16rem_1fr] items-baseline">
      <h3 className="text-[14px] text-fg-subtle">{label}</h3>
      <ul className="flex flex-wrap gap-x-6 gap-y-2">
        {items.map(s => <li key={s} className="text-[16px] text-fg-mid">{s}</li>)}
      </ul>
    </div>
  );
}
