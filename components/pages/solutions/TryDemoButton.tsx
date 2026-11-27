'use client';

import { useDemoGate } from '@/components/ui/DemoGate';

/** Opens the demo gate, styled to sit beside the primary button. */
export function TryDemoButton({ label = 'Try the demo', className, href = '/demo' }: { label?: string; className?: string; href?: string }) {
  const { requestDemo, gateModal } = useDemoGate();
  return (
    <>
      <button
        type="button"
        onClick={() => requestDemo(href)}
        className={className ?? 'inline-flex justify-center rounded-full border border-border-strong px-7 py-3.5 text-[15px] font-medium text-fg-strong hover:bg-surface-hover transition-colors'}
      >
        {label}
      </button>
      {gateModal}
    </>
  );
}
