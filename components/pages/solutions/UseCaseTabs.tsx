'use client';

import { useState } from 'react';
import { BeforeAfter, ExampleExchange } from './SolutionKit';

export type UseCase = {
  id: string;
  name: string;
  title: string;
  before: string;
  after: string;
  fits: string;
  example: { title: string; question: string; answer: string[]; footnote?: string };
};

/** Pick a use case, see the problem, what changes and an example exchange. */
export function UseCaseTabs({ cases, label }: { cases: UseCase[]; label: string }) {
  const [active, setActive] = useState(0);
  const c = cases[active];

  return (
    <div>
      <div role="tablist" aria-label={label} className="flex gap-2 overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap pb-1">
        {cases.map((u, i) => (
          <button
            key={u.id}
            role="tab"
            id={`tab-${u.id}`}
            aria-selected={i === active}
            aria-controls="usecase-panel"
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={e => {
              const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
              if (!d) return;
              e.preventDefault();
              const n = (i + d + cases.length) % cases.length;
              setActive(n);
              document.getElementById(`tab-${cases[n].id}`)?.focus();
            }}
            className={`shrink-0 rounded-full border px-4 py-2 text-[14.5px] transition-colors ${
              i === active ? 'border-brand bg-brand-fill text-brand-fg' : 'border-border text-fg-mid hover:border-border-strong hover:text-fg-strong'
            }`}
          >
            {u.name}
          </button>
        ))}
      </div>

      <div id="usecase-panel" role="tabpanel" aria-labelledby={`tab-${c.id}`} className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_1fr] items-start">
        <div>
          <h3 className="font-display text-[28px] leading-[1.12] font-semibold tracking-[-0.02em] text-fg-strong">{c.title}</h3>
          <p className="mt-3 text-[14px] text-fg-subtle">{c.fits}</p>
          <div className="mt-8">
            <BeforeAfter before={c.before} after={c.after} />
          </div>
        </div>
        <ExampleExchange {...c.example} />
      </div>
    </div>
  );
}
