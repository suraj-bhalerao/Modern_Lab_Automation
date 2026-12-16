import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Wrench } from "lucide-react";
import { capabilities, getCapabilityBySlug } from "@/data/capabilities";
import { CapabilityDiagram } from "@/components/ui/CapabilityDiagram";

export function generateStaticParams() {
  return capabilities.map((cap) => ({ slug: cap.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cap = getCapabilityBySlug(slug);
  if (!cap) return { title: "Capability Not Found" };
  return {
    title: cap.title,
    description: cap.description,
  };
}

export default async function CapabilityDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cap = getCapabilityBySlug(slug);
  if (!cap) notFound();

  return (
    <div className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/capabilities"
          className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Capabilities</span>
        </Link>

        <div className="mt-8 space-y-8">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="space-y-3 lg:col-span-7">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Capability
              </span>
              <h1 className="text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                {cap.title}
              </h1>
              <p className="text-base leading-relaxed text-muted sm:text-lg">
                {cap.tagline}
              </p>
            </div>
            <div className="lg:col-span-5">
              <CapabilityDiagram type={cap.visualType} />
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
            <h2 className="text-xl font-semibold text-ink">
              Practical Engineering Overview
            </h2>
            <p className="mt-3 text-base leading-relaxed text-muted">
              {cap.practicalOverview}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Typical Applications
              </h2>
              <ul className="space-y-3 text-sm text-ink/85">
                {cap.applications.map((app) => (
                  <li key={app} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                What We Deliver
              </h2>
              <ul className="space-y-3 text-sm text-ink/85">
                {cap.deliverables.map((del) => (
                  <li key={del} className="flex items-start gap-2.5">
                    <Wrench className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{del}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-6">
            <h2 className="mb-4 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Technologies & Tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {cap.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-line bg-canvas px-3 py-1.5 font-mono text-xs text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-start justify-between gap-4 rounded-xl border border-line bg-surface-alt p-6 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-semibold text-ink">
                Need help with {cap.shortTitle}?
              </h3>
              <p className="text-sm text-muted">
                Share your requirements and our team will discuss practical options.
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
      </div>
    </div>
  );
}
