"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { capabilities } from "@/data/capabilities";
import {
  validateEnquiryField,
  validateEnquiryPayload,
  type EnquiryFieldErrors,
  type EnquiryPayload,
} from "@/lib/validation";

const initialForm: EnquiryPayload = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  description: "",
  website: "", // honeypot
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<EnquiryPayload>(initialForm);
  const [errors, setErrors] = useState<EnquiryFieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected) {
      setForm((prev) => ({ ...prev, service: preselected }));
    }
  }, [searchParams]);

  function handleChange(
    field: keyof Omit<EnquiryPayload, "website">,
    value: string
  ) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      const nextErr = validateEnquiryField(field, value);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  }

  function handleBlur(field: keyof Omit<EnquiryPayload, "website">) {
    const err = validateEnquiryField(field, form[field] ?? "");
    setErrors((prev) => ({ ...prev, [field]: err }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validateEnquiryPayload(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus("error");
      setServerMessage("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("submitting");
    setServerMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const payload = await res.json();
      if (!res.ok) {
        if (payload.fieldErrors) {
          setErrors(payload.fieldErrors);
        }
        setStatus("error");
        setServerMessage(payload.error || "Unable to submit your inquiry. Please try again.");
        return;
      }
      setStatus("success");
      setServerMessage(
        payload.message ||
          "Thank you. Your project inquiry has been recorded for our engineering team."
      );
      setErrors({});
      setForm(initialForm);
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting the form. Please try again.");
    }
  }

  const inputClass = (hasError?: string) =>
    `min-h-[44px] w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:bg-surface focus:outline-none ${
      hasError ? "border-warm" : "border-line focus:border-accent"
    }`;

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Honeypot field for bot protection */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => setForm((prev) => ({ ...prev, website: e.target.value }))}
        />
      </div>

      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-mint/40 bg-mint-soft p-4 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-mint" />
          <div>
            <p className="font-semibold text-mint">Inquiry Received</p>
            <p className="mt-1 text-muted">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-warm/40 bg-warm-soft p-4 text-sm text-ink"
        >
          <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-warm" />
          <div>
            <p className="font-semibold text-warm">Submission Issue</p>
            <p className="mt-1 text-muted">{serverMessage}</p>
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-sm font-medium text-ink">
            Name <span className="text-warm">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            maxLength={80}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "error-name" : undefined}
            value={form.name}
            onChange={(e) => handleChange("name", e.target.value)}
            onBlur={() => handleBlur("name")}
            placeholder="Your full name"
            className={inputClass(errors.name)}
          />
          {errors.name && (
            <p id="error-name" className="mt-1 text-xs text-warm">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-ink">
            Company <span className="text-warm">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            maxLength={100}
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? "error-company" : undefined}
            value={form.company}
            onChange={(e) => handleChange("company", e.target.value)}
            onBlur={() => handleBlur("company")}
            placeholder="Company or organization"
            className={inputClass(errors.company)}
          />
          {errors.company && (
            <p id="error-company" className="mt-1 text-xs text-warm">
              {errors.company}
            </p>
          )}
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-sm font-medium text-ink">
            Email <span className="text-warm">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            maxLength={120}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "error-email" : undefined}
            value={form.email}
            onChange={(e) => handleChange("email", e.target.value)}
            onBlur={() => handleBlur("email")}
            placeholder="name@company.com"
            className={inputClass(errors.email)}
          />
          {errors.email && (
            <p id="error-email" className="mt-1 text-xs text-warm">
              {errors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-ink">
            Phone <span className="text-xs font-normal text-muted">(Optional)</span>
          </label>
          <input
            id="contact-phone"
            type="tel"
            maxLength={20}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? "error-phone" : undefined}
            value={form.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
            onBlur={() => handleBlur("phone")}
            placeholder="+91 98765 43210"
            className={inputClass(errors.phone)}
          />
          {errors.phone && (
            <p id="error-phone" className="mt-1 text-xs text-warm">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      <div>
        <label htmlFor="contact-service" className="mb-2 block text-sm font-medium text-ink">
          Service Interested In <span className="text-warm">*</span>
        </label>
        <div className="mb-2.5 flex flex-wrap gap-1.5">
          {capabilities.map((cap) => {
            const active = form.service === cap.title;
            return (
              <button
                key={cap.slug}
                type="button"
                onClick={() => handleChange("service", cap.title)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? "bg-accent text-white"
                    : "border border-line bg-canvas text-muted hover:border-accent/50 hover:text-ink"
                }`}
              >
                {cap.shortTitle}
              </button>
            );
          })}
        </div>
        <select
          id="contact-service"
          aria-invalid={Boolean(errors.service)}
          aria-describedby={errors.service ? "error-service" : undefined}
          value={form.service}
          onChange={(e) => handleChange("service", e.target.value)}
          onBlur={() => handleBlur("service")}
          className={inputClass(errors.service)}
        >
          <option value="">Select an engineering capability...</option>
          {capabilities.map((cap) => (
            <option key={cap.slug} value={cap.title}>
              {cap.title}
            </option>
          ))}
          <option value="Multidisciplinary / Custom Project">
            Multidisciplinary / Custom Project
          </option>
        </select>
        {errors.service && (
          <p id="error-service" className="mt-1 text-xs text-warm">
            {errors.service}
          </p>
        )}
      </div>

      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="contact-description" className="text-sm font-medium text-ink">
            Project Description <span className="text-warm">*</span>
          </label>
          <span className="font-mono text-xs text-muted">
            {form.description.trim().length}/2000
          </span>
        </div>
        <textarea
          id="contact-description"
          rows={5}
          maxLength={2000}
          aria-invalid={Boolean(errors.description)}
          aria-describedby={errors.description ? "error-description" : undefined}
          value={form.description}
          onChange={(e) => handleChange("description", e.target.value)}
          onBlur={() => handleBlur("description")}
          placeholder="Tell us about the workflow, web application, or data problem you are looking to solve (min. 15 characters, 3 words)."
          className={`w-full rounded-md border bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:bg-surface focus:outline-none ${
            errors.description ? "border-warm" : "border-line focus:border-accent"
          }`}
        />
        {errors.description && (
          <p id="error-description" className="mt-1 text-xs text-warm">
            {errors.description}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Send Project Inquiry</span>
          </>
        )}
      </button>
    </form>
  );
}
