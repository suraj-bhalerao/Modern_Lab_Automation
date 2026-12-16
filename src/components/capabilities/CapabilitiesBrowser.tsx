"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, CheckCircle2, Eye, X, Wrench } from "lucide-react";
import { capabilities, type Capability } from "@/data/capabilities";
import { CapabilityDiagram } from "@/components/ui/CapabilityDiagram";

const filterGroups = [
  { id: "all", label: "All Capabilities" },
  { id: "testing", label: "Web Testing & QA" },
  { id: "automation", label: "Automation & AI" },
  { id: "data", label: "Data & Extraction" },
] as const;

type FilterGroup = (typeof filterGroups)[number]["id"];

function matchesFilter(cap: Capability, filter: FilterGroup) {
  if (filter === "all") return true;
  if (filter === "testing") return cap.visualType === "testing";
  if (filter === "automation") {
    return cap.visualType === "python" || cap.visualType === "ai";
  }
  return cap.visualType === "data" || cap.visualType === "scraping";
}

export function CapabilitiesBrowser() {
  const [activeFilter, setActiveFilter] = useState<FilterGroup>("all");
  const [selectedCap, setSelectedCap] = useState<Capability | null>(null);
  const filtered = capabilities.filter((c) => matchesFilter(c, activeFilter));

  useEffect(() => {
    if (!selectedCap) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCap(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCap]);

  return (
    <div className="space-y-8">
      {/* Filter Bar */}
      <div
        className="flex flex-wrap items-center gap-2"
        role="tablist"
        aria-label="Filter engineering capabilities"
      >
        {filterGroups.map((group) => {
          const active = activeFilter === group.id;
          return (
            <button
              key={group.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveFilter(group.id)}
              className={`min-h-[40px] rounded-md px-4 py-2 text-sm font-medium transition-colors ${
                active
                  ? "bg-accent text-white"
                  : "border border-line bg-surface text-muted hover:bg-surface-alt hover:text-ink"
              }`}
            >
              {group.label}
            </button>
          );
        })}
      </div>

      {/* Capability Cards Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((cap) => (
          <article
            key={cap.slug}
            className="group flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-all hover:-translate-y-0.5 hover:border-accent-hover/50 hover:shadow-md"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-start">
                <span className="rounded bg-mint-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink">
                  {cap.shortTitle}
                </span>
              </div>

              <CapabilityDiagram type={cap.visualType} />

              <div className="space-y-2">
                <h3 className="text-xl font-semibold text-ink transition-colors group-hover:text-accent">
                  {cap.title}
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  {cap.description}
                </p>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Technologies & Tools
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cap.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/85"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted">
                  Typical Applications
                </p>
                <ul className="space-y-1.5 text-sm text-ink/80">
                  {cap.applications.slice(0, 3).map((app) => (
                    <li key={app} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-hover" />
                      <span>{app}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <button
                type="button"
                onClick={() => setSelectedCap(cap)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>Quick Preview</span>
              </button>

              <Link
                href={`/capabilities/${cap.slug}`}
                className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                <span>View Details</span>
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Quick Preview Modal */}
      {selectedCap && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="cap-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F142B]/60 p-4 backdrop-blur-xs"
          onClick={() => setSelectedCap(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-line bg-surface p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line pb-4">
              <div>
                <span className="rounded bg-mint-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-ink">
                  {selectedCap.shortTitle}
                </span>
                <h3
                  id="cap-modal-title"
                  className="mt-2 text-2xl font-bold text-ink"
                >
                  {selectedCap.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedCap(null)}
                aria-label="Close preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-line text-muted hover:bg-surface-alt hover:text-ink"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-5">
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {selectedCap.practicalOverview}
              </p>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-xl border border-line bg-canvas p-4">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Applications
                  </p>
                  <ul className="space-y-2 text-xs text-ink/85 sm:text-sm">
                    {selectedCap.applications.map((app) => (
                      <li key={app} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent" />
                        <span>{app}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-line bg-canvas p-4">
                  <p className="mb-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-accent">
                    Deliverables
                  </p>
                  <ul className="space-y-2 text-xs text-ink/85 sm:text-sm">
                    {selectedCap.deliverables.map((del) => (
                      <li key={del} className="flex items-start gap-2">
                        <Wrench className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-hover" />
                        <span>{del}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <Link
                  href={`/capabilities/${selectedCap.slug}`}
                  className="text-sm font-medium text-accent hover:text-accent-hover"
                >
                  Open Full Page →
                </Link>
                <Link
                  href={`/contact?service=${encodeURIComponent(selectedCap.title)}`}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-accent-hover"
                >
                  <span>Discuss This Service</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
