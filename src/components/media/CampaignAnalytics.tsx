"use client";

import { motion } from "framer-motion";
import { SampleTag } from "@/components/ui/SampleTag";
import { smoothPath, toPoints } from "@/lib/chart";

const WEEKS = ["W1", "W2", "W3", "W4", "W5", "W6", "W7", "W8", "W9", "W10", "W11", "W12"];
const SPEND = [42, 48, 46, 55, 61, 58, 66, 72, 70, 78, 84, 90]; // $K, illustrative
const CPA = [96, 93, 94, 88, 84, 85, 80, 76, 77, 72, 69, 66]; // $, illustrative

interface Channel {
  name: string;
  before: number;
  after: number;
  color: string;
}

const CHANNELS: Channel[] = [
  { name: "Native", before: 24, after: 34, color: "#315CFD" },
  { name: "Search", before: 26, after: 24, color: "#13B8A6" },
  { name: "Email", before: 12, after: 18, color: "#7C95FF" },
  { name: "Social", before: 22, after: 16, color: "#71D6CB" },
  { name: "Programmatic", before: 16, after: 8, color: "#D0D5DD" },
];

const W = 560;
const H = 180;

const ease = [0.22, 1, 0.36, 1] as const;

function AllocationBar({ label, field }: { label: string; field: "before" | "after" }) {
  return (
    <div className="grid grid-cols-[86px_1fr] items-center gap-3 sm:grid-cols-[110px_1fr]">
      <span className="text-[12px] text-muted">{label}</span>
      <div className="flex h-7 overflow-hidden rounded-md bg-canvas">
        {CHANNELS.map((c, i) => (
          <motion.span
            key={c.name}
            title={`${c.name}: ${c[field]}%`}
            className="flex h-full items-center justify-center border-r-2 border-white font-mono text-[10px] text-white last:border-r-0"
            style={{ backgroundColor: c.color }}
            initial={{ width: 0 }}
            whileInView={{ width: `${c[field]}%` }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.15 + i * 0.06, ease }}
          >
          </motion.span>
        ))}
      </div>
    </div>
  );
}

export function CampaignAnalytics() {
  const cpaPts = toPoints(CPA, W, H, 20, 55, 100);
  const max = Math.max(...SPEND);
  const slot = W / SPEND.length;

  return (
    <div className="overflow-hidden rounded-[var(--radius-panel)] border border-line bg-white shadow-card">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4 sm:px-6">
        <div>
          <p className="text-[14px] font-medium text-ink">Campaign analytics</p>
          <p className="text-[12px] text-muted">12-week multi-channel program · Personal loans</p>
        </div>
        <SampleTag />
      </div>

      <div className="px-5 pt-5 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <p className="max-w-xs text-[13px] leading-snug text-muted">
            Spend scales while cost per acquisition trends down.
          </p>
          <div className="flex items-center gap-4 text-[11px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="size-2.5 rounded-[3px] bg-brand-100" aria-hidden /> Spend
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-0.5 w-3.5 rounded bg-teal" aria-hidden /> CPA
            </span>
          </div>
        </div>

        <div className="relative mt-5 h-[160px] sm:h-[190px]">
          <svg
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            role="img"
            aria-label="Sample chart: weekly spend increasing while cost per acquisition declines over 12 weeks"
          >
            {[0.25, 0.5, 0.75].map((g) => (
              <line key={g} x1="0" x2={W} y1={H * g} y2={H * g} stroke="#E7EAF0" strokeDasharray="3 4" vectorEffect="non-scaling-stroke" />
            ))}
            {SPEND.map((v, i) => {
              const h = (v / max) * (H - 24);
              return (
                <motion.rect
                  key={i}
                  x={i * slot + slot * 0.22}
                  width={slot * 0.56}
                  rx={3}
                  fill={i === SPEND.length - 1 ? "#BFD0FF" : "#DDE7FF"}
                  initial={{ height: 0, y: H }}
                  whileInView={{ height: h, y: H - h }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.04, ease }}
                />
              );
            })}
            <motion.path
              d={smoothPath(cpaPts.map((p) => ({ x: p.x * ((W - slot) / W) + slot / 2, y: p.y })))}
              fill="none"
              stroke="#13B8A6"
              strokeWidth={2.25}
              vectorEffect="non-scaling-stroke"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, delay: 0.4, ease }}
            />
          </svg>
        </div>
        <div className="mt-2 flex justify-around font-mono text-[10px] text-subtle" aria-hidden>
          {WEEKS.map((w, i) => (
            <span key={w} className={i % 2 === 1 ? "hidden sm:inline" : ""}>
              {w}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 border-t border-line px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[13px] font-medium text-ink">Budget allocation</p>
          <p className="text-[11.5px] text-muted">Shifted toward lower-cost channels</p>
        </div>
        <div className="mt-4 space-y-2.5">
          <AllocationBar label="Launch (W1)" field="before" />
          <AllocationBar label="Optimized (W12)" field="after" />
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-[11.5px] text-muted">
          {CHANNELS.map((c) => (
            <li key={c.name} className="flex items-center gap-1.5">
              <span className="size-2 rounded-[3px]" style={{ backgroundColor: c.color }} aria-hidden />
              {c.name}
            </li>
          ))}
        </ul>
      </div>

    </div>
  );
}
