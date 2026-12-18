import { Check } from "lucide-react";

/** Small static product vignettes that make each service tangible. Purely illustrative. */

export function EmailVisual() {
  const rows = [
    { from: "Rate Check", subject: "Your pre-qualified loan options are ready", seg: "Intent: 7d", hot: true },
    { from: "Coverage Desk", subject: "3 ways drivers in Ohio are lowering premiums", seg: "Renewal: 30d" },
    { from: "Money Notes", subject: "Consolidating debt? Start with this checklist", seg: "Engaged: 14d" },
  ];
  return (
    <div className="rounded-xl border border-line bg-white shadow-soft">
      <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
        <p className="text-[12px] font-medium text-ink">Scheduled sends</p>
        <p className="font-mono text-[10.5px] text-subtle">Owned file · double opt-in</p>
      </div>
      <ul className="divide-y divide-line">
        {rows.map((r) => (
          <li key={r.subject} className="flex items-center gap-3 px-4 py-3">
            <span
              className={`size-2 shrink-0 rounded-full ${r.hot ? "bg-brand" : "bg-line-strong"}`}
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] text-muted">{r.from}</p>
              <p className="truncate text-[13px] font-medium text-ink">{r.subject}</p>
            </div>
            <span className="hidden shrink-0 rounded-md bg-canvas px-2 py-1 font-mono text-[10.5px] text-ink-2 min-[430px]:inline">
              {r.seg}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function NativeVisual() {
  return (
    <div className="rounded-xl border border-line bg-white p-3 shadow-soft">
      <div className="grid grid-cols-[88px_1fr] gap-3 sm:grid-cols-[104px_1fr]">
        <div
          aria-hidden
          className="relative aspect-[4/3] overflow-hidden rounded-lg bg-[linear-gradient(135deg,#DDE7FF,#E7F8F6)]"
        >
          <svg viewBox="0 0 104 78" className="absolute inset-0 h-full w-full">
            <path d="M0 60 Q26 40 46 52 T104 38 V78 H0Z" fill="#315CFD" opacity="0.18" />
            <path d="M0 68 Q30 56 52 64 T104 54 V78 H0Z" fill="#13B8A6" opacity="0.25" />
            <circle cx="78" cy="22" r="9" fill="#fff" opacity="0.8" />
          </svg>
        </div>
        <div className="min-w-0 py-0.5">
          <p className="font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">Sponsored</p>
          <p className="mt-1 text-[13px] font-medium leading-snug text-ink">
            What to compare before you refinance a personal loan this year
          </p>
          <p className="mt-1.5 text-[11.5px] text-muted">Recommended for you</p>
        </div>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2 border-t border-line pt-3 text-center">
        {[
          ["Placements", "Feed · In-article"],
          ["Testing", "Headline × image"],
          ["Landing", "Advertorial → form"],
        ].map(([k, v]) => (
          <div key={k}>
            <p className="text-[10.5px] text-subtle">{k}</p>
            <p className="mt-0.5 text-[11.5px] font-medium text-ink-2">{v}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function MediaVisual() {
  const channels = [
    { name: "Native", w: 82, bid: "Scaling" },
    { name: "Search", w: 64, bid: "Scaling" },
    { name: "Social", w: 47, bid: "Holding" },
    { name: "Display", w: 28, bid: "Reducing" },
  ];
  return (
    <div className="rounded-xl border border-line bg-white p-4 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="text-[12px] font-medium text-ink">Budget direction · today</p>
        <p className="font-mono text-[10.5px] text-subtle">By channel</p>
      </div>
      <ul className="mt-3.5 space-y-2.5">
        {channels.map((c) => (
          <li key={c.name} className="grid grid-cols-[56px_1fr_58px] items-center gap-3 text-[12px]">
            <span className="text-ink-2">{c.name}</span>
            <span className="h-1.5 overflow-hidden rounded-full bg-canvas">
              <span className="block h-full rounded-full bg-brand/80" style={{ width: `${c.w}%` }} />
            </span>
            <span
              className={`text-right font-mono text-[11px] ${c.bid === "Scaling" ? "text-teal-600" : "text-muted"}`}
            >
              {c.bid}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function LeadVisual() {
  const checks = ["Consent language captured", "Phone & email validated", "Duplicate & fraud screen", "Posted to buyer CRM"];
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <div className="rounded-xl border border-line bg-white p-4 shadow-soft">
        <div className="flex items-center justify-between">
          <p className="text-[12px] font-medium text-ink">Loan request</p>
          <p className="font-mono text-[10.5px] text-subtle">Step 3 of 4</p>
        </div>
        <div className="mt-2.5 flex gap-1" aria-hidden>
          {[1, 2, 3, 4].map((s) => (
            <span key={s} className={`h-1 flex-1 rounded-full ${s <= 3 ? "bg-brand" : "bg-line"}`} />
          ))}
        </div>
        <div className="mt-3.5 space-y-2">
          {[
            ["Amount", "$7,500"],
            ["Purpose", "Debt consolidation"],
            ["Credit range", "Good (680–719)"],
          ].map(([k, v]) => (
            <div key={k} className="flex items-center justify-between rounded-md border border-line px-2.5 py-1.5 text-[12px]">
              <span className="text-muted">{k}</span>
              <span className="font-medium text-ink">{v}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rounded-xl border border-line bg-white p-4 shadow-soft">
        <p className="text-[12px] font-medium text-ink">Before delivery</p>
        <ul className="mt-3 space-y-2.5">
          {checks.map((c) => (
            <li key={c} className="flex items-center gap-2.5 text-[12.5px] text-ink-2">
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-teal-50 text-teal-600">
                <Check className="size-2.5" strokeWidth={3} aria-hidden />
              </span>
              {c}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
