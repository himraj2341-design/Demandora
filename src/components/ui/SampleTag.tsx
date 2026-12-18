/** Marks dashboard figures as illustrative, not reported results. */
export function SampleTag({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-line bg-canvas px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-muted ${className}`}
    >
      <span className="size-1 rounded-full bg-subtle" aria-hidden />
      Sample data
    </span>
  );
}
