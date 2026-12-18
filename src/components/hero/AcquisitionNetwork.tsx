"use client";

import { motion } from "framer-motion";
import { Building2, Landmark, Mail, Newspaper, Search, ShieldCheck, ShoppingBag, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";

interface NodeDef {
  icon: LucideIcon;
  label: string;
  sub: string;
  y: number; // vertical center, % of the canvas
}

const SOURCES: NodeDef[] = [
  { icon: Mail, label: "Email", sub: "Opt-in file", y: 14 },
  { icon: Newspaper, label: "Native", sub: "In-feed", y: 38 },
  { icon: Search, label: "Search", sub: "High intent", y: 62 },
  { icon: Users, label: "Social", sub: "Modeled", y: 86 },
];

const BUYERS: NodeDef[] = [
  { icon: Landmark, label: "Lenders", sub: "Loans", y: 14 },
  { icon: ShieldCheck, label: "Insurers", sub: "Auto", y: 38 },
  { icon: Building2, label: "Finance", sub: "Banking", y: 62 },
  { icon: ShoppingBag, label: "Brands", sub: "DTC", y: 86 },
];

const CHECKS = ["Consent", "Validation", "Scoring", "Routing"];

// Connector geometry in a 100×100 space (stretched to the canvas, strokes stay crisp).
const inPath = (y: number) => `M25,${y} C33,${y} 32,50 38.5,50`;
const outPath = (y: number) => `M61.5,50 C68,50 67,${y} 75,${y}`;

const ease = [0.22, 1, 0.36, 1] as const;

function Node({ node, side, index }: { node: NodeDef; side: "left" | "right"; index: number }) {
  const Icon = node.icon;
  return (
    <motion.div
      initial={{ opacity: 0, x: side === "left" ? -10 : 10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.6, delay: 0.35 + index * 0.08, ease }}
      className={`absolute flex w-[25%] -translate-y-1/2 items-center justify-center gap-2 rounded-xl border border-line bg-white px-2 py-2 text-center shadow-soft sm:justify-start sm:text-left sm:gap-2.5 sm:px-2.5 ${
        side === "left" ? "left-0" : "right-0"
      }`}
      style={{ top: `${node.y}%` }}
    >
      <span
        className={`hidden size-8 shrink-0 items-center justify-center rounded-lg sm:flex ${
          side === "left" ? "bg-brand-50 text-brand" : "bg-teal-50 text-teal-600"
        }`}
      >
        <Icon className="size-3.5 sm:size-4" strokeWidth={1.75} aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block truncate text-[11.5px] font-medium text-ink sm:text-[12.5px]">{node.label}</span>
        <span className="hidden truncate text-[10.5px] text-muted sm:block">{node.sub}</span>
      </span>
    </motion.div>
  );
}

/** Hero visual: how demand flows from channels, through one quality layer, to advertisers. */
export function AcquisitionNetwork() {
  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-[24px] border border-line bg-white/70 p-4 shadow-float backdrop-blur-sm sm:p-6">
        <div aria-hidden className="bg-dots absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

        <div className="relative flex items-center justify-between gap-3">
          <p className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-muted">Acquisition network</p>
          <span className="flex items-center gap-1.5 rounded-full border border-line bg-white px-2.5 py-1 text-[11px] text-ink-2">
            <span className="size-1.5 animate-pulse-dot rounded-full bg-teal" aria-hidden />
            Routing live
          </span>
        </div>

        <div className="relative mt-4 aspect-[5/4] sm:aspect-[16/12]">
          <p className="absolute -top-0.5 left-0 hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-subtle sm:block">
            Channels
          </p>
          <p className="absolute -top-0.5 right-0 hidden font-mono text-[9.5px] uppercase tracking-[0.16em] text-subtle sm:block">
            Advertisers
          </p>

          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 h-full w-full overflow-visible"
            aria-hidden
          >
            {SOURCES.map((s, i) => (
              <g key={s.label}>
                <path d={inPath(s.y)} fill="none" stroke="#DDE7FF" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
                <motion.path
                  d={inPath(s.y)}
                  fill="none"
                  stroke="#315CFD"
                  strokeWidth={1.5}
                  strokeDasharray="4 8"
                  vectorEffect="non-scaling-stroke"
                  className="animate-dash"
                  style={{ animationDelay: `${i * -0.4}s` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                />
              </g>
            ))}
            {BUYERS.map((b, i) => (
              <g key={b.label}>
                <path d={outPath(b.y)} fill="none" stroke="#CFF1EC" strokeWidth={1.25} vectorEffect="non-scaling-stroke" />
                <motion.path
                  d={outPath(b.y)}
                  fill="none"
                  stroke="#13B8A6"
                  strokeWidth={1.5}
                  strokeDasharray="4 8"
                  vectorEffect="non-scaling-stroke"
                  className="animate-dash"
                  style={{ animationDelay: `${i * -0.5}s` }}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85 }}
                  transition={{ delay: 1.1 + i * 0.1 }}
                />
              </g>
            ))}
          </svg>

          {SOURCES.map((s, i) => (
            <Node key={s.label} node={s} side="left" index={i} />
          ))}
          {BUYERS.map((b, i) => (
            <Node key={b.label} node={b} side="right" index={i + 2} />
          ))}

          {/* Core */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2, ease }}
            className="absolute left-1/2 top-1/2 w-[23%] -translate-x-1/2 -translate-y-1/2"
          >
            <div aria-hidden className="absolute -inset-3 rounded-[22px] border border-dashed border-brand/25 sm:-inset-4" />
            <div className="relative rounded-2xl bg-ink p-2.5 text-white shadow-[0_18px_40px_-14px_rgb(16_24_40/0.6)] sm:p-3.5">
              <div className="flex flex-col items-center text-center">
                <svg width="26" height="26" viewBox="0 0 32 32" fill="none" aria-hidden>
                  <rect width="32" height="32" rx="8" fill="#FFFFFF" fillOpacity="0.08" />
                  <path d="M10 8.5h5.5a7.5 7.5 0 0 1 0 15H10" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" />
                  <path d="M10 18.5l3.6-3.4 2.6 2.3 3.6-4.2" stroke="#6F8DFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="10" cy="18.5" r="1.9" fill="#13B8A6" />
                </svg>
                <p className="mt-1.5 text-[10.5px] font-medium leading-tight sm:text-[12px]">Quality layer</p>
              </div>
              <ul className="mt-2.5 hidden space-y-1 border-t border-white/10 pt-2.5 sm:block">
                {CHECKS.map((c, i) => (
                  <motion.li
                    key={c}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 + i * 0.15 }}
                    className="flex items-center justify-between text-[10.5px] text-white/70"
                  >
                    {c}
                    <span className="size-1.5 rounded-full bg-teal" aria-hidden />
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
