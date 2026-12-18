interface LogoProps {
  tone?: "dark" | "light";
  className?: string;
}

/** Demandora mark: a "D" bowl drawn as a rising signal line, with a teal origin point. */
export function Logo({ tone = "dark", className = "" }: LogoProps) {
  const ink = tone === "dark" ? "#101828" : "#FFFFFF";
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden>
        <rect width="32" height="32" rx="8" fill={ink} />
        <path
          d="M10 8.5h5.5a7.5 7.5 0 0 1 0 15H10"
          stroke={tone === "dark" ? "#FFFFFF" : "#101828"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path d="M10 18.5l3.6-3.4 2.6 2.3 3.6-4.2" stroke="#315CFD" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="10" cy="18.5" r="1.9" fill="#13B8A6" />
      </svg>
      <span
        className="font-display text-[19px] font-semibold tracking-[-0.03em]"
        style={{ color: ink }}
      >
        Demandora
      </span>
    </span>
  );
}
