export type ServiceIconName = "email" | "native" | "media" | "leads";

/** Custom 40px line icons, drawn on a 40×40 grid in the brand palette. */
export function ServiceIcon({ name }: { name: ServiceIconName }) {
  const common = {
    fill: "none",
    strokeWidth: 1.6,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
  };
  return (
    <span className="relative inline-flex size-[52px] items-center justify-center rounded-[14px] border border-brand-100 bg-[linear-gradient(180deg,#FFFFFF,#EEF4FF)] shadow-[0_1px_0_#fff_inset,0_6px_14px_-8px_rgb(49_92_253/0.45)]">
      <svg width="28" height="28" viewBox="0 0 40 40" aria-hidden>
        {name === "email" && (
          <>
            <rect x="6" y="10" width="28" height="20" rx="3" stroke="#101828" {...common} />
            <path d="M7 12l13 9 13-9" stroke="#101828" {...common} />
            <circle cx="31" cy="11" r="4.5" fill="#315CFD" />
            <path d="M29.2 11l1.3 1.3 2.4-2.6" stroke="#fff" {...common} strokeWidth={1.4} />
          </>
        )}
        {name === "native" && (
          <>
            <rect x="7" y="6" width="26" height="28" rx="3" stroke="#101828" {...common} />
            <rect x="11" y="10" width="18" height="8" rx="1.5" fill="#315CFD" opacity="0.18" stroke="#315CFD" strokeWidth={1.4} />
            <path d="M11 22.5h18M11 26.5h12" stroke="#101828" {...common} />
            <path d="M11 30.5h7" stroke="#13B8A6" {...common} strokeWidth={2} />
          </>
        )}
        {name === "media" && (
          <>
            <path d="M7 33h26" stroke="#101828" {...common} />
            <rect x="9" y="22" width="5" height="11" rx="1" stroke="#101828" {...common} />
            <rect x="17.5" y="16" width="5" height="17" rx="1" stroke="#101828" {...common} />
            <rect x="26" y="10" width="5" height="23" rx="1" fill="#315CFD" stroke="#315CFD" strokeWidth={1.4} />
            <path d="M8 16l7-5 5 3 8-7" stroke="#13B8A6" {...common} />
          </>
        )}
        {name === "leads" && (
          <>
            <path d="M7 9h26l-9.5 11v9l-7 3V20z" stroke="#101828" {...common} />
            <path d="M11.5 13.5h17" stroke="#315CFD" {...common} />
            <circle cx="29" cy="30" r="5" fill="#13B8A6" />
            <path d="M26.8 30l1.5 1.5 2.9-3" stroke="#fff" {...common} strokeWidth={1.5} />
          </>
        )}
      </svg>
    </span>
  );
}
