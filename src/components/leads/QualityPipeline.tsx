"use client";

import { motion } from "framer-motion";
import { FileCheck2, Fingerprint, Gauge, Route, ScrollText, Send } from "lucide-react";
import type { LucideIcon } from "lucide-react";

const ease = [0.22, 1, 0.36, 1] as const;

interface Stage {
  icon: LucideIcon;
  label: string;
  detail: string;
}

const STAGES: Stage[] = [
  { icon: ScrollText, label: "Capture", detail: "Form & disclosures" },
  { icon: FileCheck2, label: "Consent", detail: "Language + timestamp" },
  { icon: Fingerprint, label: "Validate", detail: "Phone, email, address" },
  { icon: Gauge, label: "Score", detail: "Intent & fraud model" },
  { icon: Route, label: "Route", detail: "Filters, caps, pricing" },
  { icon: Send, label: "Deliver", detail: "Post & confirm" },
];

/** Six-step, real-time path every lead takes before it reaches a buyer. */
export function ValidationPipeline() {
  return (
    <div className="rounded-[var(--radius-panel)] border border-line bg-white p-5 shadow-soft sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-[14px] font-medium text-ink">Real-time validation pipeline</p>
          <p className="mt-0.5 text-[12px] text-muted">The path every lead takes before it reaches you</p>
        </div>
      </div>

      {/* Horizontal on tablet+, vertical on phones */}
      <ol className="relative mt-8 grid gap-4 sm:grid-cols-6 sm:gap-2">
        <span aria-hidden className="absolute left-[19px] top-2 bottom-2 w-px bg-line sm:left-[8%] sm:right-[8%] sm:top-[19px] sm:bottom-auto sm:h-px sm:w-auto" />
        <motion.span
          aria-hidden
          className="absolute left-[19px] top-2 hidden h-px origin-left bg-[linear-gradient(90deg,#315CFD,#13B8A6)] sm:left-[8%] sm:top-[19px] sm:block sm:w-[84%]"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, delay: 0.2, ease }}
        />
        {STAGES.map(({ icon: Icon, label, detail }, i) => (
          <motion.li
            key={label}
            className="relative flex items-center gap-4 sm:flex-col sm:items-center sm:gap-0 sm:text-center"
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: 0.15 + i * 0.2, ease }}
          >
            <span
              className={`relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-white ${
                i === STAGES.length - 1 ? "border-teal/40 text-teal-600" : "border-brand-100 text-brand"
              }`}
            >
              <Icon className="size-[17px]" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="min-w-0 sm:mt-3">
              <span className="block text-[13px] font-medium text-ink">{label}</span>
              <span className="block text-[11.5px] leading-snug text-muted">{detail}</span>
            </span>
          </motion.li>
        ))}
      </ol>

      <p className="mt-8 border-t border-line pt-5 text-[13px] leading-relaxed text-muted">
        All six steps run automatically in real time, and every lead keeps a full audit trail your compliance team can review on request.
      </p>
    </div>
  );
}

