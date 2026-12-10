"use client";

import React, { useId, useState } from "react";
import { CheckCircle2, Info, Send } from "lucide-react";
import { products } from "@/data/products";

export const enquiryTypes = [
  "Product enquiry",
  "Licensing & partnership",
  "Contract manufacturing",
  "Distribution partnership",
  "Research collaboration",
  "Product safety / pharmacovigilance",
  "General enquiry",
] as const;

const topicToType: Record<string, (typeof enquiryTypes)[number]> = {
  partnership: "Licensing & partnership",
  manufacturing: "Contract manufacturing",
  distribution: "Distribution partnership",
  research: "Research collaboration",
  pharmacovigilance: "Product safety / pharmacovigilance",
  support: "General enquiry",
};

interface EnquiryFormProps {
  tone?: "light" | "dark";
  defaultProduct?: string | null;
  defaultTopic?: string | null;
  /** Hide the product selector (used on product pages where the product is fixed). */
  lockProduct?: boolean;
  title?: string;
  subtitle?: string;
}

type Fields = {
  name: string;
  organisation: string;
  email: string;
  country: string;
  type: string;
  product: string;
  message: string;
  consent: boolean;
};

type Errors = Partial<Record<keyof Fields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function EnquiryForm({
  tone = "light",
  defaultProduct,
  defaultTopic,
  lockProduct = false,
  title = "Send an enquiry",
  subtitle = "Our business development team typically responds within two working days.",
}: EnquiryFormProps) {
  const uid = useId();
  const validProduct = products.find((p) => p.slug === defaultProduct);
  const initial: Fields = {
    name: "",
    organisation: "",
    email: "",
    country: "",
    type: validProduct ? "Product enquiry" : (topicToType[defaultTopic ?? ""] ?? "Product enquiry"),
    product: validProduct?.slug ?? "",
    message: validProduct
      ? `We would like to receive technical and commercial information for ${validProduct.brand} (${validProduct.generic}).`
      : "",
    consent: false,
  };

  const [fields, setFields] = useState<Fields>(initial);
  const [errors, setErrors] = useState<Errors>({});
  const [reference, setReference] = useState<string | null>(null);

  const dark = tone === "dark";
  const labelCls = `block text-[11px] font-bold uppercase tracking-[0.12em] mb-2 ${dark ? "text-slate-300" : "text-slate-500"}`;
  const inputCls = (hasError: boolean) =>
    `w-full rounded-2xl border px-4 py-3.5 text-sm transition-all duration-300 focus:outline-none focus:ring-4 ${
      dark
        ? "bg-white/[0.05] text-white placeholder:text-slate-500 border-white/10 hover:border-white/20 focus:border-teal-300/70 focus:ring-teal-300/15 focus:bg-white/[0.08]"
        : "bg-slate-50/70 text-navy placeholder:text-slate-400 border-slate-200 hover:border-slate-300 focus:bg-white focus:border-primary focus:ring-primary/10"
    } ${hasError ? (dark ? "border-rose-400" : "border-rose-500") : ""}`;
  const errorCls = `mt-1.5 text-xs font-medium ${dark ? "text-rose-300" : "text-rose-600"}`;

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setFields((f) => ({ ...f, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const validate = (f: Fields): Errors => {
    const e: Errors = {};
    if (f.name.trim().length < 2) e.name = "Please enter your full name.";
    if (f.organisation.trim().length < 2) e.organisation = "Please enter your organisation.";
    if (!EMAIL_RE.test(f.email.trim())) e.email = "Please enter a valid business email address.";
    if (f.country.trim().length < 2) e.country = "Please enter your country.";
    if (f.message.trim().length < 20) e.message = "Please describe your requirement (at least 20 characters).";
    if (!f.consent) e.consent = "Please confirm you understand this is a demonstration form.";
    return e;
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    const found = validate(fields);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      const first = Object.keys(found)[0];
      document.getElementById(`${uid}-${first}`)?.focus();
      return;
    }
    setReference(`DEMO-${Date.now().toString(36).toUpperCase().slice(-6)}`);
  };

  const reset = () => {
    setFields(initial);
    setErrors({});
    setReference(null);
  };

  const selectedProduct = products.find((p) => p.slug === fields.product);

  if (reference) {
    return (
      <div
        role="status"
        className={`rounded-3xl p-8 text-center ${dark ? "bg-slate-900/60 border border-slate-800" : "bg-white border border-slate-200 shadow-sm"}`}
      >
        <div className="mx-auto w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
          <CheckCircle2 className="w-7 h-7" />
        </div>
        <h3 className={`mt-5 text-xl font-extrabold ${dark ? "text-white" : "text-slate-950"}`}>Demonstration submission recorded</h3>
        <p className={`mt-2 text-sm leading-relaxed max-w-md mx-auto ${dark ? "text-slate-400" : "text-slate-600"}`}>
          Reference <strong className={dark ? "text-white" : "text-slate-900"}>{reference}</strong>. This is a demonstration
          website, so your enquiry has <strong>not</strong> been sent or stored. In a live deployment it would be routed to the{" "}
          {fields.type.toLowerCase()} team.
        </p>
        <dl className={`mt-6 text-left text-sm rounded-2xl p-5 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2 ${dark ? "bg-slate-950/60 text-slate-300" : "bg-slate-50 text-slate-700"}`}>
          <dt className="font-semibold">Name</dt>
          <dd>{fields.name}</dd>
          <dt className="font-semibold">Organisation</dt>
          <dd>{fields.organisation}</dd>
          <dt className="font-semibold">Enquiry</dt>
          <dd>{fields.type}</dd>
          {selectedProduct && (
            <>
              <dt className="font-semibold">Product</dt>
              <dd>
                {selectedProduct.brand} ({selectedProduct.code})
              </dd>
            </>
          )}
        </dl>
        <button
          type="button"
          onClick={reset}
          className={`mt-6 text-sm font-semibold underline underline-offset-4 cursor-pointer ${dark ? "text-teal-300" : "text-primary"}`}
        >
          Submit another enquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
      <div>
        <h3 className={`text-2xl font-extrabold tracking-[-0.02em] ${dark ? "text-white" : "text-navy"}`}>{title}</h3>
        <p className={`mt-1 text-sm ${dark ? "text-slate-400" : "text-slate-600"}`}>{subtitle}</p>
      </div>

      <div className={`flex items-start gap-2.5 rounded-xl px-3.5 py-2.5 text-xs leading-relaxed ${dark ? "bg-amber-400/10 text-amber-200 border border-amber-400/20" : "bg-amber-50 text-amber-900 border border-amber-200/70"}`}>
        <Info className="w-4 h-4 shrink-0 mt-px" aria-hidden="true" />
        Demonstration form: submissions are validated in your browser but are not transmitted or stored.
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor={`${uid}-name`} className={labelCls}>Full name *</label>
          <input id={`${uid}-name`} value={fields.name} onChange={(e) => set("name", e.target.value)} autoComplete="name" placeholder="Dr. Jane Smith" aria-invalid={!!errors.name} aria-describedby={errors.name ? `${uid}-name-err` : undefined} className={inputCls(!!errors.name)} />
          {errors.name && <p id={`${uid}-name-err`} className={errorCls}>{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-organisation`} className={labelCls}>Organisation *</label>
          <input id={`${uid}-organisation`} value={fields.organisation} onChange={(e) => set("organisation", e.target.value)} autoComplete="organization" placeholder="Company or institution" aria-invalid={!!errors.organisation} aria-describedby={errors.organisation ? `${uid}-organisation-err` : undefined} className={inputCls(!!errors.organisation)} />
          {errors.organisation && <p id={`${uid}-organisation-err`} className={errorCls}>{errors.organisation}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-email`} className={labelCls}>Business email *</label>
          <input id={`${uid}-email`} type="email" value={fields.email} onChange={(e) => set("email", e.target.value)} autoComplete="email" placeholder="name@company.com" aria-invalid={!!errors.email} aria-describedby={errors.email ? `${uid}-email-err` : undefined} className={inputCls(!!errors.email)} />
          {errors.email && <p id={`${uid}-email-err`} className={errorCls}>{errors.email}</p>}
        </div>
        <div>
          <label htmlFor={`${uid}-country`} className={labelCls}>Country *</label>
          <input id={`${uid}-country`} value={fields.country} onChange={(e) => set("country", e.target.value)} autoComplete="country-name" placeholder="e.g. United Kingdom" aria-invalid={!!errors.country} aria-describedby={errors.country ? `${uid}-country-err` : undefined} className={inputCls(!!errors.country)} />
          {errors.country && <p id={`${uid}-country-err`} className={errorCls}>{errors.country}</p>}
        </div>
        <div className={lockProduct ? "sm:col-span-2" : ""}>
          <label htmlFor={`${uid}-type`} className={labelCls}>Enquiry type</label>
          <select id={`${uid}-type`} value={fields.type} onChange={(e) => set("type", e.target.value)} className={`${inputCls(false)} cursor-pointer`}>
            {enquiryTypes.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
        {!lockProduct && (
          <div>
            <label htmlFor={`${uid}-product`} className={labelCls}>Product of interest</label>
            <select id={`${uid}-product`} value={fields.product} onChange={(e) => set("product", e.target.value)} className={`${inputCls(false)} cursor-pointer`}>
              <option value="">Not product-specific</option>
              {products.map((p) => (
                <option key={p.slug} value={p.slug}>
                  {p.brand} ({p.code})
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {lockProduct && selectedProduct && (
        <p className={`text-sm rounded-xl px-4 py-3 ${dark ? "bg-slate-950/60 text-slate-300" : "bg-slate-50 text-slate-700"}`}>
          Product: <strong>{selectedProduct.brand}</strong> · {selectedProduct.generic} · {selectedProduct.code}
        </p>
      )}

      <div>
        <label htmlFor={`${uid}-message`} className={labelCls}>Requirement *</label>
        <textarea id={`${uid}-message`} rows={4} value={fields.message} onChange={(e) => set("message", e.target.value)} placeholder="Markets, volumes, strengths, pack sizes or documentation required…" aria-invalid={!!errors.message} aria-describedby={errors.message ? `${uid}-message-err` : undefined} className={`${inputCls(!!errors.message)} resize-y`} />
        {errors.message && <p id={`${uid}-message-err`} className={errorCls}>{errors.message}</p>}
      </div>

      <div>
        <label className={`flex items-start gap-3 text-sm cursor-pointer ${dark ? "text-slate-300" : "text-slate-700"}`}>
          <input id={`${uid}-consent`} type="checkbox" checked={fields.consent} onChange={(e) => set("consent", e.target.checked)} aria-invalid={!!errors.consent} className="mt-0.5 w-4 h-4 rounded accent-[#0A66C2]" />
          I understand this is a demonstration form and that no information will be sent.
        </label>
        {errors.consent && <p className={errorCls}>{errors.consent}</p>}
      </div>

      <button
        type="submit"
        className={`group/btn inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-sm font-bold transition-all duration-300 cursor-pointer active:scale-[0.98] ${
          dark
            ? "bg-white text-navy hover:bg-primary-light"
            : "bg-brand-gradient text-white shadow-[0_14px_34px_-14px_rgba(10,102,194,0.75)] hover:shadow-[0_18px_40px_-14px_rgba(10,102,194,0.9)] hover:-translate-y-0.5"
        }`}
      >
        Submit enquiry <Send className="w-4 h-4 transition-transform group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5" />
      </button>
    </form>
  );
}
