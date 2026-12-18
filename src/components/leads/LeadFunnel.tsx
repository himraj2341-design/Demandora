"use client";

import { motion } from "framer-motion";

interface Stage {
  label: string;
  note: string;
  width: number;
  fill: string;
  text: string;
  filter?: string;
}

const STAGES: Stage[] = [
  { label: "Audience reached", note: "Owned email + paid media", width: 100, fill: "#EEF4FF", text: "text-ink" },
  { label: "Engaged visitors", note: "Read pre-sell content", width: 90, fill: "#DDE7FF", text: "text-ink", filter: "Intent filter" },
  { label: "Form starts", note: "Entered the lead flow", width: 81, fill: "#BFD0FF", text: "text-ink" },
  { label: "Completed & consented", note: "Disclosures + consent", width: 73, fill: "#7C95FF", text: "text-white", filter: "Consent check" },
  { label: "Verified & de-duplicated", note: "Validation + fraud screen", width: 66, fill: "#315CFD", text: "text-white", filter: "Quality screen" },
  { label: "Delivered & accepted", note: "Posted in real time", width: 59, fill: "#13B8A6", text: "text-white" },
];

export function LeadFunnel() {
  return (
    <div className="rounded-[var(--radius-panel)] border border-line bg-white p-5 shadow-card sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[14px] font-medium text-ink">Lead generation funnel</p>
          <p className="text-[12px] text-muted">How a program narrows reach into ready buyers</p>
        </div>
      </div>

      <ol className="mt-7 space-y-1.5" aria-label="Sample funnel stages">
        {STAGES.map((s, i) => (
          <li key={s.label} className="grid grid-cols-1 items-center gap-1 sm:grid-cols-[1fr_96px] sm:gap-4">
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, scaleX: 0.6 }}
                whileInView={{ opacity: 1, scaleX: 1 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className={`flex min-h-[54px] items-center justify-center gap-3 px-5 text-center sm:px-7 ${s.text}`}
                style={{
                  width: `max(${s.width}%, 268px)`,
                  maxWidth: "100%",
                  backgroundColor: s.fill,
                  clipPath: "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 14px 100%)",
                }}
              >
                <span className="min-w-0">
                  <span className="block truncate text-[13px] font-medium">{s.label}</span>
                  <span className={`block truncate text-[11px] ${s.text === "text-white" ? "text-white/75" : "text-muted"}`}>
                    {s.note}
                  </span>
                </span>
              </motion.div>
            </div>
            <span className="hidden text-[11px] text-subtle sm:block">
              {s.filter && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-px w-3 bg-line-strong" aria-hidden />
                  {s.filter}
                </span>
              )}
            </span>
          </li>
        ))}
      </ol>

      <p className="mt-6 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
        Every stage narrows the audience toward consumers who are ready to talk to you — and
        nothing reaches your team without passing consent and quality checks.
      </p>
    </div>
  );
}
