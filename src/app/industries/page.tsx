import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { industries } from "@/data/industries";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "How Modern Lab of Automation applies Python automation, software development, data engineering, web extraction, and AI across ten industries.",
};

export default function IndustriesPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Industries We Serve"
        title="Applying automation where teams need clarity and reliability."
        description="Different industries face different operational bottlenecks. Below is how our software and data capabilities address real-world challenges across ten sectors."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2">
            {industries.map((ind) => (
              <article
                key={ind.slug}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6"
              >
                <div className="space-y-5">
                  <PlaceholderFrame
                    src={ind.imageUrl}
                    alt={`${ind.name} sector`}
                    placeholderLabel={ind.imagePlaceholder}
                    aspect="wide"
                  />

                  <div className="space-y-2">
                    <h2 className="text-2xl font-semibold text-ink">{ind.name}</h2>
                    <p className="text-sm leading-relaxed text-muted">
                      {ind.summary}
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                      Problems Automation Solves
                    </p>
                    <ul className="space-y-1.5 text-sm text-ink/85">
                      {ind.problemsSolved.map((problem) => (
                        <li key={problem} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                          <span>{problem}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap gap-1.5 border-t border-line pt-4">
                  {ind.relevantCapabilities.map((cap) => (
                    <span
                      key={cap}
                      className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/80"
                    >
                      {cap}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-surface-alt p-8 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-xl font-semibold text-ink">
                Working in one of these sectors?
              </h3>
              <p className="mt-1 text-sm text-muted">
                Tell us about your workflow and we will share how our team approaches similar problems.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
