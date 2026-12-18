"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, ChevronDown, Loader2 } from "lucide-react";
import { ButtonContent, buttonClassName } from "@/components/ui/ButtonLink";
import { useId, useState, type FormEvent } from "react";

const PARTNERSHIP_TYPES = [
  "Advertiser / Direct brand",
  "Financial institution or lender",
  "Insurance carrier or agency",
  "Publisher or media partner",
  "Agency",
  "Other",
] as const;

type Field = "name" | "email" | "company" | "type" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Record<Field, string>>;

const EMPTY: Values = { name: "", email: "", company: "", type: "", message: "" };

const FREE_DOMAINS = new Set([
  "gmail.com",
  "yahoo.com",
  "hotmail.com",
  "outlook.com",
  "aol.com",
  "icloud.com",
  "live.com",
  "msn.com",
  "proton.me",
  "protonmail.com",
]);

function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your full name.";
  const email = v.email.trim().toLowerCase();
  if (!email) e.email = "Please enter your business email.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) e.email = "Please enter a valid email address.";
  else if (FREE_DOMAINS.has(email.split("@")[1])) e.email = "Please use your company email address.";
  if (v.company.trim().length < 2) e.company = "Please enter your company name.";
  if (!v.type) e.type = "Please select a partnership type.";
  if (v.message.trim().length < 20) e.message = "Please share a few details (at least 20 characters).";
  return e;
}

const inputBase =
  "block w-full rounded-xl border bg-white px-4 text-[15px] text-ink placeholder:text-subtle transition-[border-color,box-shadow] duration-200 focus:outline-none focus:ring-4";

function fieldClass(hasError: boolean) {
  return `${inputBase} ${
    hasError
      ? "border-[#F04438] focus:border-[#F04438] focus:ring-[#F04438]/10"
      : "border-line-strong hover:border-ink/30 focus:border-brand focus:ring-brand/10"
  }`;
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="flex items-center gap-1.5 overflow-hidden pt-1.5 text-[13px] text-[#D92D20]"
        >
          <AlertCircle className="size-3.5 shrink-0" aria-hidden />
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  );
}

export function ContactForm() {
  const uid = useId();
  const [values, setValues] = useState<Values>(EMPTY);
  const [errors, setErrors] = useState<Errors>({});
  const [touched, setTouched] = useState<Partial<Record<Field, boolean>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submittedName, setSubmittedName] = useState("");

  const id = (f: Field) => `${uid}-${f}`;

  const update = (f: Field, value: string) => {
    const next = { ...values, [f]: value };
    setValues(next);
    if (touched[f]) setErrors((prev) => ({ ...prev, [f]: validate(next)[f] }));
  };

  const blur = (f: Field) => {
    setTouched((t) => ({ ...t, [f]: true }));
    setErrors((prev) => ({ ...prev, [f]: validate(values)[f] }));
  };

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const result = validate(values);
    setErrors(result);
    setTouched({ name: true, email: true, company: true, type: true, message: true });
    const firstInvalid = (Object.keys(result) as Field[])[0];
    if (firstInvalid) {
      document.getElementById(id(firstInvalid))?.focus();
      return;
    }
    setStatus("submitting");
    // Demo only — no data leaves the browser.
    await new Promise((r) => setTimeout(r, 1100));
    setSubmittedName(values.name.trim().split(/\s+/)[0]);
    setStatus("success");
  };

  const reset = () => {
    setValues(EMPTY);
    setErrors({});
    setTouched({});
    setStatus("idle");
  };

  const describedBy = (f: Field) => (errors[f] ? `${id(f)}-error` : undefined);

  return (
    <div className="relative rounded-[var(--radius-panel)] border border-line bg-white p-5 shadow-card sm:p-8">
      <AnimatePresence mode="wait" initial={false}>
        {status === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.4 }}
            className="flex min-h-[520px] flex-col items-center justify-center py-10 text-center"
            role="status"
            aria-live="polite"
          >
            <span className="flex size-14 items-center justify-center rounded-full bg-teal-50 text-teal-600">
              <CheckCircle2 className="size-7" aria-hidden />
            </span>
            <h3 className="mt-6 font-display text-[26px] font-semibold tracking-[-0.02em] text-ink">
              Thank you, {submittedName}.
            </h3>
            <p className="mt-3 max-w-sm text-[15px] leading-[1.65] text-muted">
              Your inquiry has been received. A member of our partnerships team will review your
              details and reply within one business day.
            </p>
            <p className="mt-6 rounded-full bg-canvas px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-subtle">
              Demo form · no data was sent
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-8 min-h-11 rounded-full border border-line-strong px-5 text-[14px] font-medium text-ink transition-colors hover:border-ink/40"
            >
              Send another inquiry
            </button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="space-y-5"
            aria-label="Partnership inquiry"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={id("name")} className="mb-2 block text-[13.5px] font-medium text-ink">
                  Full Name
                </label>
                <input
                  id={id("name")}
                  name="name"
                  autoComplete="name"
                  placeholder="Jordan Ellis"
                  value={values.name}
                  onChange={(e) => update("name", e.target.value)}
                  onBlur={() => blur("name")}
                  aria-invalid={!!errors.name}
                  aria-describedby={describedBy("name")}
                  className={`${fieldClass(!!errors.name)} h-12`}
                />
                <FieldError id={`${id("name")}-error`} message={errors.name} />
              </div>
              <div>
                <label htmlFor={id("email")} className="mb-2 block text-[13.5px] font-medium text-ink">
                  Business Email
                </label>
                <input
                  id={id("email")}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  placeholder="jordan@company.com"
                  value={values.email}
                  onChange={(e) => update("email", e.target.value)}
                  onBlur={() => blur("email")}
                  aria-invalid={!!errors.email}
                  aria-describedby={describedBy("email")}
                  className={`${fieldClass(!!errors.email)} h-12`}
                />
                <FieldError id={`${id("email")}-error`} message={errors.email} />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor={id("company")} className="mb-2 block text-[13.5px] font-medium text-ink">
                  Company
                </label>
                <input
                  id={id("company")}
                  name="company"
                  autoComplete="organization"
                  placeholder="Company name"
                  value={values.company}
                  onChange={(e) => update("company", e.target.value)}
                  onBlur={() => blur("company")}
                  aria-invalid={!!errors.company}
                  aria-describedby={describedBy("company")}
                  className={`${fieldClass(!!errors.company)} h-12`}
                />
                <FieldError id={`${id("company")}-error`} message={errors.company} />
              </div>
              <div>
                <label htmlFor={id("type")} className="mb-2 block text-[13.5px] font-medium text-ink">
                  Partnership Type
                </label>
                <div className="relative">
                  <select
                    id={id("type")}
                    name="type"
                    value={values.type}
                    onChange={(e) => update("type", e.target.value)}
                    onBlur={() => blur("type")}
                    aria-invalid={!!errors.type}
                    aria-describedby={describedBy("type")}
                    className={`${fieldClass(!!errors.type)} h-12 appearance-none pr-10 ${values.type ? "" : "text-subtle"}`}
                  >
                    <option value="" disabled>
                      Select one
                    </option>
                    {PARTNERSHIP_TYPES.map((t) => (
                      <option key={t} value={t} className="text-ink">
                        {t}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3.5 top-1/2 size-4 -translate-y-1/2 text-muted" aria-hidden />
                </div>
                <FieldError id={`${id("type")}-error`} message={errors.type} />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-baseline justify-between">
                <label htmlFor={id("message")} className="block text-[13.5px] font-medium text-ink">
                  Message
                </label>
                <span className="tabular font-mono text-[11px] text-subtle">{values.message.length}/1000</span>
              </div>
              <textarea
                id={id("message")}
                name="message"
                rows={5}
                maxLength={1000}
                placeholder="Tell us about your verticals, target states, volume goals, and how you prefer to receive leads."
                value={values.message}
                onChange={(e) => update("message", e.target.value)}
                onBlur={() => blur("message")}
                aria-invalid={!!errors.message}
                aria-describedby={describedBy("message")}
                className={`${fieldClass(!!errors.message)} resize-y py-3 leading-relaxed`}
              />
              <FieldError id={`${id("message")}-error`} message={errors.message} />
            </div>

            <div className="flex flex-col gap-4 pt-1 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[12.5px] leading-relaxed text-muted sm:max-w-[16rem]">
                By submitting, you agree to be contacted about your inquiry. See our{" "}
                <Link href="/privacy" className="text-ink underline underline-offset-2 hover:text-brand">
                  Privacy Policy
                </Link>
                .
              </p>
              <button
                type="submit"
                disabled={status === "submitting"}
                className={buttonClassName("primary", status !== "submitting", "disabled:cursor-wait disabled:opacity-80")}
              >
                {status === "submitting" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="size-4 animate-spin" aria-hidden /> Sending…
                  </span>
                ) : (
                  <ButtonContent arrow>Submit Inquiry</ButtonContent>
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
