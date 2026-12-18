interface SectionLabelProps {
  index: string;
  children: string;
  tone?: "light" | "dark";
}

/** Small editorial eyebrow, e.g. "02 — Our Services". */
export function SectionLabel({ index, children, tone = "light" }: SectionLabelProps) {
  const dark = tone === "dark";
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] ${
        dark ? "text-white/60" : "text-muted"
      }`}
    >
      <span className={dark ? "text-teal" : "text-brand"}>{index}</span>
      <span aria-hidden className={`h-px w-8 ${dark ? "bg-white/25" : "bg-line-strong"}`} />
      {children}
    </p>
  );
}
