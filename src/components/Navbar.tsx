"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useState } from "react";
import { Logo } from "@/components/ui/Logo";
import { CONTACT, NAV_ITEMS } from "@/lib/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section currently crossing the upper third of the viewport.
  useEffect(() => {
    const sections = NAV_ITEMS.map((n) => document.getElementById(n.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Lock page scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = () => mq.matches && setOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const floating = scrolled || open;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        floating ? "px-3 pt-3 sm:px-5" : "px-0 pt-0"
      }`}
    >
      <AnimatePresence>
        {open && (
          <motion.div
            key="scrim"
            className="fixed inset-0 -z-10 bg-ink/25 backdrop-blur-[3px] lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      <div
        className={`mx-auto border transition-[max-width,background-color,border-color,box-shadow,border-radius] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          floating
            ? "max-w-[1200px] rounded-2xl border-line/90 bg-white/80 shadow-[0_1px_0_rgb(255_255_255/0.8)_inset,0_12px_32px_-12px_rgb(16_24_40/0.18)] backdrop-blur-xl backdrop-saturate-150"
            : "max-w-[1280px] rounded-none border-transparent bg-transparent"
        }`}
      >
        <nav
          aria-label="Primary"
          className={`flex items-center justify-between transition-[height,padding] duration-500 ${
            floating ? "h-[60px] pl-4 pr-2.5 sm:pl-5" : "h-[76px] px-5 sm:px-8 lg:h-[88px]"
          }`}
        >
          <a href="#home" aria-label="Demandora — back to top" onClick={() => setOpen(false)} className="shrink-0">
            <Logo />
          </a>

          <ul className="hidden items-center lg:flex">
            {NAV_ITEMS.filter((item) => item.id !== "contact").map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative flex h-10 items-center whitespace-nowrap px-2 text-[13px] xl:px-3 xl:text-[13.5px] tracking-[-0.005em] transition-colors duration-300 ${
                      isActive ? "text-ink" : "text-muted hover:text-ink"
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-indicator"
                        className="absolute inset-x-2 -bottom-px h-[2px] xl:inset-x-3 rounded-full bg-brand"
                        transition={{ type: "spring", stiffness: 420, damping: 36 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <span aria-hidden className="hidden h-5 w-px bg-line-strong lg:block" />
            <a
              href="#contact"
              className="group relative isolate hidden min-h-10 items-center gap-2 overflow-hidden rounded-full bg-ink py-1 pl-4 pr-1 text-[13.5px] font-medium text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.14),0_6px_16px_-8px_rgb(16_24_40/0.5)] sm:inline-flex"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 translate-y-[101%] bg-brand transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0"
              />
              Contact Us
              <span className="flex size-8 items-center justify-center rounded-full bg-white/12 transition-colors duration-500 group-hover:bg-white group-hover:text-brand">
                <ArrowUpRight
                  aria-hidden
                  className="size-4 transition-transform duration-500 group-hover:rotate-45"
                />
              </span>
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="inline-flex size-11 items-center justify-center rounded-full border border-line-strong bg-white text-ink transition-colors hover:border-ink/40 lg:hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={open ? "x" : "menu"}
                  initial={{ opacity: 0, rotate: -45 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 45 }}
                  transition={{ duration: 0.18 }}
                >
                  {open ? <X className="size-5" /> : <Menu className="size-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="menu"
              id="mobile-menu"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden lg:hidden"
            >
              <div className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-line px-4 pb-5 pt-2 sm:px-5">
                <ul className="divide-y divide-line">
                  {NAV_ITEMS.filter((item) => item.id !== "contact").map((item, i) => (
                    <motion.li
                      key={item.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.04 + 0.03 * i, duration: 0.3 }}
                    >
                      <a
                        href={`#${item.id}`}
                        onClick={() => setOpen(false)}
                        className="flex min-h-[52px] items-center justify-between font-display text-[18px] font-medium tracking-[-0.01em] text-ink"
                      >
                        <span className="flex items-baseline gap-4">
                          <span className="w-6 font-mono text-[11px] text-subtle">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {item.label}
                        </span>
                        {active === item.id ? (
                          <span className="size-1.5 rounded-full bg-brand" aria-hidden />
                        ) : (
                          <ArrowUpRight className="size-4 text-subtle" aria-hidden />
                        )}
                      </a>
                    </motion.li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="mt-4 flex min-h-12 items-center justify-center gap-2 rounded-full bg-ink text-[15px] font-medium text-white"
                >
                  Contact Us <ArrowUpRight className="size-4" aria-hidden />
                </a>
                <p className="mt-4 text-center text-[13px] text-muted">
                  Partnerships:{" "}
                  <a className="text-ink underline-offset-4 hover:underline" href={`mailto:${CONTACT.partnerships}`}>
                    {CONTACT.partnerships}
                  </a>
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
