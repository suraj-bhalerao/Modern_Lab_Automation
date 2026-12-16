"use client";

import { useState, useEffect, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { capabilities } from "@/data/capabilities";

interface FormState {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  description: string;
}

const initialForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  description: "",
};

export function ContactForm() {
  const searchParams = useSearchParams();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [serverMessage, setServerMessage] = useState("");

  useEffect(() => {
    const preselected = searchParams.get("service");
    if (preselected) {
      setForm((prev) => ({ ...prev, service: preselected }));
    }
  }, [searchParams]);

  function validate(data: FormState) {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!data.name.trim()) nextErrors.name = "Please enter your name.";
    if (!data.company.trim()) nextErrors.company = "Please enter your company or organization.";
    if (!data.email.trim()) {
      nextErrors.email = "Please enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!data.service.trim()) nextErrors.service = "Please select a service area.";
    if (data.description.trim().length < 15) {
      nextErrors.description = "Please briefly describe your project (at least 15 characters).";
    }
    return nextErrors;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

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
        setStatus("error");
        setServerMessage(payload.error || "Unable to submit your inquiry. Please try again.");
        return;
      }
      setStatus("success");
      setServerMessage(
        payload.message ||
          "Thank you. Your project inquiry has been recorded for our engineering team."
      );
      setForm(initialForm);
    } catch {
      setStatus("error");
      setServerMessage("Network error while submitting the form. Please try again.");
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {status === "success" && (
        <div
          role="status"
          className="flex items-start gap-3 rounded-lg border border-accent/30 bg-accent-soft p-4 text-sm text-ink"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
          <div>
            <p className="font-semibold text-accent">Inquiry Received</p>
            <p className="mt-1 text-muted">{serverMessage}</p>
          </div>
        </div>
      )}

      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-lg border border-warm/35 bg-warm-soft p-4 text-sm text-ink"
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
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your full name"
            className="min-h-[44px] w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none"
          />
          {errors.name && <p className="mt-1 text-xs text-warm">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="contact-company" className="mb-1.5 block text-sm font-medium text-ink">
            Company <span className="text-warm">*</span>
          </label>
          <input
            id="contact-company"
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="Company or organization"
            className="min-h-[44px] w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none"
          />
          {errors.company && <p className="mt-1 text-xs text-warm">{errors.company}</p>}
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
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="name@company.com"
            className="min-h-[44px] w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none"
          />
          {errors.email && <p className="mt-1 text-xs text-warm">{errors.email}</p>}
        </div>

        <div>
          <label htmlFor="contact-phone" className="mb-1.5 block text-sm font-medium text-ink">
            Phone
          </label>
          <input
            id="contact-phone"
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="Optional phone number"
            className="min-h-[44px] w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none"
          />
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
                onClick={() => setForm({ ...form, service: cap.title })}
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
          value={form.service}
          onChange={(e) => setForm({ ...form, service: e.target.value })}
          className="min-h-[44px] w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink focus:border-accent focus:bg-surface focus:outline-none"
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
        {errors.service && <p className="mt-1 text-xs text-warm">{errors.service}</p>}
      </div>

      <div>
        <label htmlFor="contact-description" className="mb-1.5 block text-sm font-medium text-ink">
          Project Description <span className="text-warm">*</span>
        </label>
        <textarea
          id="contact-description"
          rows={5}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          placeholder="Tell us about the workflow, software, or data problem you are looking to solve."
          className="w-full rounded-md border border-line bg-canvas px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface focus:outline-none"
        />
        {errors.description && <p className="mt-1 text-xs text-warm">{errors.description}</p>}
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
