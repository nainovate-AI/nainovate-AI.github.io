'use client';

import {
  Block,
  BookDemoButton,
  ButtonLink,
  IllustrativeNote,
  NextStep,
  PageHero,
  RuledGrid,
  Screen,
} from '@/components/pages/kit/PageKit';

const SIGNALS = [
  { label: 'Cargo above its temperature limit', weight: 0.42, evidence: '9 °C against 5 °C' },
  { label: 'Time above the limit', weight: 0.28, evidence: '20 minutes, rising' },
  { label: 'Load at risk', weight: 0.18, evidence: '38 pallets, chilled' },
  { label: 'Repeat readings on the same truck', weight: 0.12, evidence: '2 last month' },
];

const EVIDENCE = [
  { src: 'Fleet telematics', ref: 'R-14', detail: 'Cargo temperature every 5 minutes, route and position' },
  { src: 'Fleet telematics', ref: 'R-14, 30 days', detail: 'Two earlier warm readings last month' },
  { src: 'Warehouse system', ref: 'SH-2104', detail: '38 pallets of dairy and frozen desserts, with lot numbers' },
  { src: 'Warehouse system', ref: 'North DC', detail: 'Free dock, cold-room space and truck R-09' },
  { src: 'ERP', ref: 'Harbour Mart', detail: 'Order, delivery slot and contract renewal date' },
  { src: 'Quality test record', ref: 'QT-5521', detail: 'Core temperatures: 31 pallets within limit, 7 over' },
];

const TIMELINE = [
  { t: '06:40', event: 'Watchlist WAT-014 raises a signal on SH-2104', who: 'Watchlists' },
  { t: '06:41', event: 'Recommendation REC-221 drafted with its evidence', who: 'Recommendations' },
  { t: '06:52', event: 'Priya S., dispatch lead, approves REC-221', who: 'Person' },
  { t: '06:52', event: 'The re-route workflow runs its six steps', who: 'Workflow' },
  { t: '06:53', event: 'Initiative opened for the four teams involved', who: 'Coordination' },
  { t: '07:10', event: 'AI agent drafts a reply to the Harbour Mart store; Nisha P. checks and sends it', who: 'Ask' },
  { t: '10:15', event: 'Arjun M., quality lead, releases 31 pallets and writes off 7', who: 'Person' },
  { t: '16:30', event: 'Rahul D., finance, approves credit note CN-0912', who: 'Person' },
  { t: 'Day 2', event: 'Maintenance finds a worn door seal on R-14 (MT-338)', who: 'Maintenance log' },
];

const RECORDS = [
  { k: 'Decision log', d: 'Each decision with the recommendation, the evidence and who made the call.' },
  { k: 'Audit trail', d: 'Every answer, action and approval, in order, with who asked and who approved.' },
  { k: 'Data lineage', d: 'Which documents and tables each answer and recommendation used.' },
  { k: 'Access history', d: 'Who viewed which screen, dashboard or record, and when.', tag: 'On the roadmap' },
  { k: 'Retention policies', d: 'How long records are kept, set per workspace.', tag: 'On the roadmap' },
  { k: 'Who it is for', d: 'Compliance and risk teams, auditors, and anyone asked “why did the AI do that?”' },
];

export default function TraceAuditClient() {
  return (
    <main className="relative bg-bg overflow-hidden">
      <PageHero
        kicker="Trace and audit"
        title="See why the AI did what it did, and who agreed."
        lead={
          <p>
            Every answer, action and approval is recorded with the data it used. When someone asks why a decision was
            made, you open the trace instead of reconstructing it from chat threads.
          </p>
        }
        actions={
          <>
            <BookDemoButton />
            <ButtonLink href="/platform/security-governance">Security and governance</ButtonLink>
          </>
        }
        aside={
          <Screen
            kind="trace"
            alt="Audit trail of recent events: an email sent, a dashboard viewed, a workflow started"
            caption="Trace and audit in Nia. Illustration with sample data."
          />
        }
      />

      <Block title="What is recorded">
        <RuledGrid rows={RECORDS} cols={3} />
      </Block>

      <Block title="Open a trace: SH-2104" lead="The trace for the example that runs through this section, from signal to approved action.">
        <div className="border-t border-border pt-6">
          <p className="text-[14px] text-fg-subtle">Decision summary</p>
          <p className="mt-2 max-w-4xl text-[18px] leading-relaxed text-fg-strong">
            Re-route truck R-14 to North DC and hold the 38 pallets of SH-2104 for testing. Send truck R-09 with a
            same-day replacement, tell Harbour Mart’s account manager and book R-14 for a refrigeration check.
            Approved by Priya S., dispatch lead, at 06:52.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div className="min-w-0">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">Why it was recommended</h3>
            <ul className="mt-5 border-t border-border">
              {SIGNALS.map(s => (
                <li key={s.label} className="border-b border-border py-4">
                  <div className="flex items-baseline justify-between gap-6">
                    <span className="text-[15.5px] text-fg-strong">{s.label}</span>
                    <span className="tabular-nums text-fg-strong">{s.weight.toFixed(2)}</span>
                  </div>
                  <div className="mt-2 flex items-center gap-4">
                    <div className="h-1 flex-1 rounded-full bg-border">
                      <div className="h-1 rounded-full bg-[var(--signal)]" style={{ width: `${s.weight * 100}%` }} />
                    </div>
                    <span className="w-40 shrink-0 text-right text-[13.5px] text-fg-subtle">{s.evidence}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-[22px] font-semibold text-fg-strong">The evidence behind it</h3>
            <ul className="mt-5 border-t border-border">
              {EVIDENCE.map(e => (
                <li key={e.src + e.ref} className="grid gap-1 border-b border-border py-4 sm:grid-cols-[9rem_9rem_1fr] sm:gap-4">
                  <span className="text-[14px] text-fg-subtle">{e.src}</span>
                  <span className="font-mono text-[13.5px] text-fg-strong">{e.ref}</span>
                  <span className="text-[15px] text-fg-mid">{e.detail}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14">
          <h3 className="font-display text-[22px] font-semibold text-fg-strong">Timeline</h3>
          <ol className="mt-5 border-t border-border">
            {TIMELINE.map((r, i) => (
              <li key={i} className="grid grid-cols-[4rem_1fr] gap-2 border-b border-border py-4 sm:grid-cols-[4rem_1fr_10rem]">
                <span className="tabular-nums text-fg-subtle">{r.t}</span>
                <span className={`text-[15.5px] ${r.who === 'Person' ? 'text-[var(--decision)]' : 'text-fg-strong'}`}>{r.event}</span>
                <span className="col-start-2 text-[14px] text-fg-subtle sm:col-start-auto sm:text-right">{r.who}</span>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8">
          <IllustrativeNote />
        </div>
      </Block>

      <NextStep
        title="One shipment, four teams. See how they work it together."
        actions={
          <>
            <ButtonLink href="/decision-intelligence/coordination" solid>See the Coordination Center</ButtonLink>
            <ButtonLink href="/decision-intelligence">Back to the overview</ButtonLink>
          </>
        }
      />
    </main>
  );
}
