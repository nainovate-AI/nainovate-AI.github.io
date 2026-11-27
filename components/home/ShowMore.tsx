'use client';

import { Children, useState } from 'react';

/**
 * On phones, show the first few items and a button for the rest; from the
 * md breakpoint up, everything shows. Decided with CSS, so the server and
 * the browser render the same markup.
 */
export function ShowMoreOnPhone({ initial, label, children }: { initial: number; label: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const items = Children.toArray(children);
  const hidden = items.length - initial;
  return (
    <>
      {items.map((c, i) => (
        <div key={i} className={!open && i >= initial ? 'max-md:hidden' : undefined}>{c}</div>
      ))}
      {hidden > 0 && !open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="liquid-glass liquid-glass-press mt-8 w-full rounded-full px-6 py-3.5 text-[15px] font-medium text-fg-strong md:hidden"
        >
          {label.replace('{n}', String(hidden))}
        </button>
      )}
    </>
  );
}
