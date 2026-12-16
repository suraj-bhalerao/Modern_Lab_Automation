import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { companyInfo } from "@/data/company";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Modern Lab of Automation, our engineering approach, mission, vision, and how we work.",
};

export default function AboutPage() {
  return (
    <div>
      <PageHeader
        eyebrow="About Modern Lab of Automation"
        title="Software and automation engineering built for real-world operations."
        description={companyInfo.about.intro}
      />

      {/* Who We Are & What We Do */}
      <section className="border-b border-line bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-8 lg:col-span-7">
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-ink">Who We Are</h2>
                <p className="text-base leading-relaxed text-muted">
                  {companyInfo.about.whoWeAre}
                </p>
              </div>
              <div className="space-y-3">
                <h2 className="text-2xl font-semibold text-ink">What We Do</h2>
                <p className="text-base leading-relaxed text-muted">
                  {companyInfo.about.whatWeDo}
                </p>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PlaceholderFrame
                src="/images/office-1.jpg"
                alt="Modern Lab of Automation Office"
                placeholderLabel="Office and engineering workspace"
                aspect="video"
              />
            </div>
          </div>

          {/* Mission & Vision */}
          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-line bg-surface p-7 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Our Mission
              </p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-ink">
                {companyInfo.about.mission}
              </p>
            </div>
            <div className="rounded-xl border border-line bg-surface p-7 sm:p-8">
              <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Our Vision
              </p>
              <p className="mt-3 text-lg font-medium leading-relaxed text-ink">
                {companyInfo.about.vision}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-surface-alt py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
              How We Work
            </p>
            <h2 className="text-2xl font-semibold text-ink sm:text-3xl">
              From workflow study to documented handover
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {companyInfo.about.howWeWork.map((item) => (
              <div
                key={item.step}
                className="rounded-xl border border-line bg-surface p-6"
              >
                <h3 className="text-lg font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              href="/capabilities"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
            >
              <span>Explore Our Capabilities</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/infrastructure"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-md border border-line bg-surface px-5 py-2.5 text-sm font-medium text-ink hover:bg-canvas"
            >
              <span>View Office & Workspace</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
