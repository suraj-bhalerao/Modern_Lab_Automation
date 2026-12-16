import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { projects, getProjectBySlug } from "@/data/projects";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const proj = getProjectBySlug(slug);
  if (!proj) return { title: "Project Not Found" };
  return {
    title: proj.title,
    description: proj.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const proj = getProjectBySlug(slug);
  if (!proj) notFound();

  return (
    <div className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/projects"
          className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>

        <div className="mt-8 space-y-8">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="text-accent">{proj.industry}</span>
              <span className="text-muted">•</span>
              <span className="text-ink/80">Client: {proj.clientName}</span>
            </div>
            <h1 className="text-2xl font-semibold text-ink sm:text-4xl">
              {proj.title}
            </h1>
            <p className="text-base leading-relaxed text-muted">
              {proj.summary}
            </p>
          </div>

          <PlaceholderFrame
            src={proj.imageUrl}
            alt={proj.title}
            placeholderLabel={proj.imagePlaceholder}
            aspect="wide"
          />

          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Challenges
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {proj.challenges}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Solution Implemented
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {proj.solution}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-6">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Results Achieved
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted">
                {proj.results}
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-line bg-surface p-6">
            <h2 className="mb-3 font-mono text-xs font-semibold uppercase tracking-wider text-accent">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-2">
              {proj.technologies.map((tech) => (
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
                Planning a similar automation project?
              </h3>
              <p className="text-sm text-muted">
                Get in touch to discuss your technical requirements.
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
