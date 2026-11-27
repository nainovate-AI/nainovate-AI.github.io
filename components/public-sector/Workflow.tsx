'use client';

import { useRef, useState } from 'react';
import { CheckCircle2, AlertTriangle, XCircle, Sparkles, UserCheck, Undo2, Share2 } from 'lucide-react';
import workflowData from '@/data/demo/public-sector/building-permits/workflow.json';

type Application = (typeof workflowData.applications)[number];
type Decision = { kind: 'approved' | 'returned' | 'referred'; at: string };

const REC_LABEL: Record<string, string> = {
  approve: 'Recommend: approve',
  return: 'Recommend: send back',
  refer: 'Recommend: refer to fire department',
};

const REC_TONE: Record<string, string> = {
  approve: 'text-emerald-500 bg-emerald-500/10',
  return: 'text-amber-500 bg-amber-500/10',
  refer: 'text-sky-500 bg-sky-500/10',
};

const DECISION_LABEL: Record<Decision['kind'], string> = {
  approved: 'Approved',
  returned: 'Sent back to applicant',
  referred: 'Referred to fire department',
};

function CheckIcon({ result }: { result: string }) {
  if (result === 'pass') return <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />;
  if (result === 'fail') return <XCircle className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />;
  return <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />;
}

/**
 * The public-sector workflow: AI does the first pass on each application,
 * an officer reads the findings and decides. A decision is recorded with
 * the officer's name and time; nothing changes until a person clicks.
 */
export default function PublicSectorWorkflow() {
  const apps = workflowData.applications;
  const [selectedId, setSelectedId] = useState(apps[0].id);
  const [decisions, setDecisions] = useState<Record<string, Decision>>({});
  const detailRef = useRef<HTMLElement>(null);
  const selected = apps.find((a) => a.id === selectedId) ?? apps[0];
  const pending = apps.filter((a) => !decisions[a.id]).length;

  const decide = (app: Application, kind: Decision['kind']) => {
    const at = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    setDecisions((d) => ({ ...d, [app.id]: { kind, at } }));
  };

  return (
    <div className="p-4 md:p-6 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-fg-strong">{workflowData.title}</h1>
          <p className="text-sm text-fg-strong/60 mt-1 max-w-2xl">{workflowData.description}</p>
        </div>
        <p className="text-sm text-fg-strong/70 shrink-0">
          {pending} of {apps.length} waiting for a decision
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
        {/* Queue */}
        <ul className="space-y-2" aria-label="Applications waiting for review">
          {apps.map((a) => {
            const d = decisions[a.id];
            const active = a.id === selected.id;
            return (
              <li key={a.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(a.id);
                    // On a phone the detail sits below the queue: bring it into view.
                    if (window.matchMedia('(max-width: 1023px)').matches) {
                      requestAnimationFrame(() => detailRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
                    }
                  }}
                  aria-pressed={active}
                  className={`w-full text-left rounded-xl border p-4 transition-colors ${
                    active ? 'border-brand bg-brand-soft' : 'border-fg-strong/10 bg-white/[0.02] hover:bg-fg-strong/5'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-semibold text-fg-strong tabular-nums whitespace-nowrap">{a.id}</span>
                    <span className="text-xs text-fg-strong/60 text-right">
                      {d ? `${DECISION_LABEL[d.kind]} · ${d.at}` : `Waiting ${a.waitingDays} day${a.waitingDays === 1 ? '' : 's'}`}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-fg-strong/80">{a.applicant} · {a.area}</p>
                  <span className={`mt-2 inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${REC_TONE[a.recommendation]}`}>
                    {REC_LABEL[a.recommendation]}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Detail */}
        <section ref={detailRef} className="scroll-mt-16 rounded-xl border border-fg-strong/10 bg-white/[0.02] p-5 space-y-5" aria-live="polite">
          <div>
            <p className="text-xs text-fg-strong/60">{selected.location}</p>
            <h2 className="mt-0.5 text-lg font-semibold text-fg-strong">
              {selected.id} · {selected.applicant}
            </h2>
          </div>

          <div className="rounded-lg bg-surface-2 border border-fg-strong/10 p-4">
            <p className="flex items-center gap-2 text-xs font-medium text-fg-strong/70">
              <Sparkles className="w-3.5 h-3.5 text-brand" /> AI first pass
            </p>
            <p className="mt-2 text-sm text-fg-strong leading-relaxed">{selected.summary}</p>
          </div>

          <ul className="space-y-3">
            {selected.checks.map((c) => (
              <li key={c.label} className="flex gap-2.5">
                <CheckIcon result={c.result} />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-fg-strong">{c.label}</p>
                  <p className="text-sm text-fg-strong/65">{c.note}</p>
                </div>
              </li>
            ))}
          </ul>

          {decisions[selected.id] ? (
            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-fg-strong">
              <p className="font-medium">
                {DECISION_LABEL[decisions[selected.id].kind]} by {workflowData.officer} at {decisions[selected.id].at}.
              </p>
              <p className="mt-1 text-fg-strong/70">
                Recorded in the audit trail with the AI findings above, so anyone can see why.
              </p>
            </div>
          ) : (
            <div>
              <p className="text-xs text-fg-strong/60 mb-2">Your decision, {workflowData.officer}</p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => decide(selected, 'approved')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg bg-brand-fill px-4 text-sm font-semibold text-brand-fg hover:opacity-90"
                >
                  <UserCheck className="w-4 h-4" /> Approve
                </button>
                <button
                  type="button"
                  onClick={() => decide(selected, 'returned')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg border border-fg-strong/15 px-4 text-sm text-fg-strong hover:bg-fg-strong/5"
                >
                  <Undo2 className="w-4 h-4" /> Send back
                </button>
                <button
                  type="button"
                  onClick={() => decide(selected, 'referred')}
                  className="inline-flex items-center gap-1.5 min-h-[44px] rounded-lg border border-fg-strong/15 px-4 text-sm text-fg-strong hover:bg-fg-strong/5"
                >
                  <Share2 className="w-4 h-4" /> Refer
                </button>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
