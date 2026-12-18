import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";

export type ButtonVariant = "primary" | "secondary" | "light" | "outline-dark";

const base =
  "group relative isolate inline-flex min-h-12 items-center justify-center gap-3 overflow-hidden whitespace-nowrap rounded-full text-[15px] font-medium tracking-[-0.005em] transition-[color,border-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.985] focus-visible:outline-offset-4";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-ink text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_1px_2px_rgb(16_24_40/0.24),0_8px_20px_-8px_rgb(16_24_40/0.45)] hover:shadow-[inset_0_1px_0_rgb(255_255_255/0.2),0_1px_2px_rgb(16_24_40/0.2),0_14px_30px_-10px_rgb(49_92_253/0.6)]",
  secondary:
    "border border-line-strong bg-white text-ink shadow-soft hover:border-ink/25 hover:shadow-card",
  light: "bg-white text-ink shadow-[0_10px_30px_-12px_rgb(0_0_0/0.5)] hover:text-ink",
  "outline-dark": "border border-white/20 text-white hover:border-white/45",
};

/** Hover fill layer that rises from below — the brand's signature button motion. */
const fills: Record<ButtonVariant, string> = {
  primary: "bg-[linear-gradient(100deg,#2449E0,#315CFD_55%,#3F6BFF)]",
  secondary: "bg-canvas",
  light: "bg-brand-50",
  "outline-dark": "bg-white/[0.07]",
};

const badge: Record<ButtonVariant, string> = {
  primary: "bg-white/12 text-white group-hover:bg-white group-hover:text-brand",
  secondary: "bg-ink text-white group-hover:bg-brand",
  light: "bg-ink text-white group-hover:bg-brand",
  "outline-dark": "bg-white/10 text-white group-hover:bg-white group-hover:text-ink",
};

export function buttonClassName(variant: ButtonVariant = "primary", arrow = false, extra = "") {
  return `${base} ${variants[variant]} ${arrow ? "pl-6 pr-1.5" : "px-6"} ${extra}`;
}

/** Shared inner markup: hover fill, top sheen, label and the arrow badge with a slide-through arrow. */
export function ButtonContent({
  children,
  variant = "primary",
  arrow = false,
}: {
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
}) {
  return (
    <>
      <span
        aria-hidden
        className={`absolute inset-0 -z-10 translate-y-[101%] rounded-[inherit] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 ${fills[variant]}`}
      />
      {variant === "primary" && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/3 -skew-x-12 bg-white/20 opacity-0 blur-md transition-[left,opacity] duration-700 group-hover:left-[110%] group-hover:opacity-100"
        />
      )}
      <span className="relative">{children}</span>
      {arrow && (
        <span
          aria-hidden
          className={`relative flex size-9 items-center justify-center overflow-hidden rounded-full transition-colors duration-500 ${badge[variant]}`}
        >
          <ArrowRight className="size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[180%]" strokeWidth={2} />
          <ArrowRight className="absolute size-4 -translate-x-[180%] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0" strokeWidth={2} />
        </span>
      )}
    </>
  );
}

interface ButtonLinkProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  arrow?: boolean;
  className?: string;
}

export function ButtonLink({ href, children, variant = "primary", arrow = false, className = "" }: ButtonLinkProps) {
  return (
    <a href={href} className={buttonClassName(variant, arrow, className)}>
      <ButtonContent variant={variant} arrow={arrow}>
        {children}
      </ButtonContent>
    </a>
  );
}
