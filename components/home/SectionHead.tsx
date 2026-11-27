/** Section heading used across the home page: left-aligned, no label above it. */
export function SectionHead({ title, lead, id }: { title: string; lead?: string; id?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="font-display text-[34px] leading-[1.08] sm:text-[44px] font-semibold tracking-[-0.03em] text-fg-strong">
        {title}
      </h2>
      {lead && <p className="mt-5 text-[18px] leading-relaxed text-fg-mid">{lead}</p>}
    </div>
  );
}
