import type { Metadata } from "next";
import { Suspense } from "react";
import { Mail, Phone, MapPin, Clock, Linkedin, Github, Youtube } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { ContactForm } from "@/components/contact/ContactForm";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Discuss your Python automation, web testing, data engineering, web extraction, or AI project with Modern Lab of Automation.",
};

export default function ContactPage() {
  const { contact } = companyInfo;

  return (
    <div>
      <PageHeader
        eyebrow="Contact"
        title="Discuss your software or automation project."
        description="Share what you are looking to automate, build, or organize. Our team will review your inquiry and follow up directly."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Inquiry Form */}
            <div className="rounded-xl border border-line bg-surface p-6 sm:p-8 lg:col-span-7">
              <h2 className="mb-2 text-2xl font-semibold text-ink">
                Project Inquiry Form
              </h2>
              <p className="mb-6 text-sm text-muted">
                Fields marked with <span className="text-warm">*</span> are required.
              </p>
              <Suspense fallback={<div className="h-96 animate-pulse rounded-lg bg-surface-alt" />}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Official Contact Details */}
            <div className="space-y-6 lg:col-span-5">
              <div className="space-y-5 rounded-xl border border-line bg-surface p-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Official Contact Details
                </h2>

                <div className="space-y-4 text-sm text-ink/85">
                  <div className="flex items-start gap-3">
                    <Mail className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-mono text-xs text-muted">Email</p>
                      <p className="mt-0.5">{contact.email}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-mono text-xs text-muted">Telephone</p>
                      <p className="mt-0.5">{contact.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-mono text-xs text-muted">Office Address</p>
                      <p className="mt-0.5">
                        {contact.addressLine1}
                        <br />
                        {contact.addressLine2}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                    <div>
                      <p className="font-mono text-xs text-muted">Business Hours</p>
                      <p className="mt-0.5">{contact.hours}</p>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="border-t border-line pt-5">
                  <p className="mb-3 font-mono text-xs text-muted">Official Channels</p>
                  <div className="flex flex-wrap gap-3">
                    {contact.socials.linkedin ? (
                      <a
                        href={contact.socials.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-line bg-canvas px-3 py-1.5 text-xs text-ink hover:border-accent"
                      >
                        <Linkedin className="h-4 w-4 text-accent" />
                        <span>LinkedIn</span>
                      </a>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded border border-dashed border-line px-3 py-1.5 font-mono text-xs text-muted">
                        <Linkedin className="h-3.5 w-3.5" />
                        <span>LinkedIn URL to be added</span>
                      </span>
                    )}
                    {contact.socials.github && (
                      <a
                        href={contact.socials.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-line bg-canvas px-3 py-1.5 text-xs text-ink hover:border-accent"
                      >
                        <Github className="h-4 w-4 text-accent" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {contact.socials.youtube && (
                      <a
                        href={contact.socials.youtube}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded border border-line bg-canvas px-3 py-1.5 text-xs text-ink hover:border-accent"
                      >
                        <Youtube className="h-4 w-4 text-accent" />
                        <span>YouTube</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>

              {/* Map Placeholder */}
              <div className="rounded-xl border border-line bg-surface p-6">
                <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                  Map & Directions
                </h3>
                {contact.mapEmbedUrl ? (
                  <iframe
                    src={contact.mapEmbedUrl}
                    title="MLA Office Map"
                    className="h-56 w-full rounded-md border border-line"
                    loading="lazy"
                  />
                ) : (
                  <div className="flex h-48 items-center justify-center rounded-md border border-dashed border-line bg-surface-alt p-4 text-center font-mono text-xs text-muted">
                    Office map location will appear here once address details are published.
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
