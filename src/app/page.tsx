import Link from "next/link";
import { ArrowRight, ArrowUpRight, Terminal, CheckSquare, Database, Sparkles } from "lucide-react";
import { HeroSection } from "@/components/three/HeroSection";
import { CapabilitiesBrowser } from "@/components/capabilities/CapabilitiesBrowser";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { companyInfo } from "@/data/company";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { projects } from "@/data/projects";

const disciplineIcons = [Terminal, CheckSquare, Database, Sparkles];

export default function HomePage() {
  return (
    <div>
      {/* 1. Hero */}
      <HeroSection />

      {/* 2. About Us */}
      <section className="border-b border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="space-y-5 lg:col-span-6">
              <span className="inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                About Us
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Practical engineering across automation, web testing, and data.
              </h2>
              <p className="text-base leading-relaxed text-muted">
                {companyInfo.about.intro}
              </p>
              <p className="text-base leading-relaxed text-muted">
                {companyInfo.about.whatWeDo}
              </p>
              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  <span>Read More About Us</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {companyInfo.about.disciplines.map((item, idx) => {
                const Icon = disciplineIcons[idx % disciplineIcons.length];
                return (
                  <div
                    key={item.title}
                    className="rounded-xl border border-line bg-canvas p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-accent-hover/40 hover:shadow-md"
                  >
                    <div className="mb-3 inline-flex h-10 w-10 items-center justify-center rounded-lg bg-accent-soft text-accent">
                      <Icon className="h-5 w-5" strokeWidth={1.8} />
                    </div>
                    <h3 className="text-base font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.summary}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Our Capabilities */}
      <section className="border-b border-line bg-surface-alt py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block rounded-full bg-white px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-accent shadow-2xs">
                Our Capabilities
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Focused engineering for everyday operations
              </h2>
              <p className="text-base text-muted">
                From Python workflow utilities and Pytest/TestNG web testing suites to structured data pipelines and applied AI.
              </p>
            </div>
            <Link
              href="/capabilities"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <span>All Capability Details</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <CapabilitiesBrowser />
        </div>
      </section>

      {/* 4. Industries We Serve */}
      <section className="border-b border-line bg-surface py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <span className="inline-block rounded-full bg-accent-soft px-3 py-1 font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                Industries We Serve
              </span>
              <h2 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl lg:text-4xl">
                Where our work applies
              </h2>
              <p className="text-base text-muted">
                Every sector has its own operational constraints. Here are the practical problems our software and automation capabilities address across ten industries.
              </p>
            </div>
            <Link
              href="/industries"
              className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-semibold text-accent hover:text-accent-hover"
            >
              <span>Explore All 10 Sectors</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industries.slice(0, 6).map((ind) => (
              <div
                key={ind.slug}
                className="flex flex-col justify-between overflow-hidden rounded-xl border border-line bg-canvas transition-all hover:-translate-y-0.5 hover:shadow-md"
              >
                <PlaceholderFrame
                  src={ind.imageUrl}
                  alt={ind.name}
                  placeholderLabel={ind.imagePlaceholder}
                  aspect="video"
                  className="rounded-none border-0 border-b border-line"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div className="space-y-2">
                    <h3 className="text-lg font-semibold text-ink">{ind.name}</h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {ind.summary}
                    </p>
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5 border-t border-line pt-4">
                    {ind.relevantCapabilities.map((cap) => (
                      <span
                        key={cap}
                        className="rounded bg-accent-soft px-2 py-0.5 font-mono text-[11px] font-medium text-accent"
                      >
                        {cap}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Products & Projects Overview */}
      <section className="border-b border-line bg-canvas py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Products Preview */}
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orchid">
                    Our Products
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-ink">
                    Testing & Automation Tools
                  </h2>
                </div>
                <Link
                  href="/products"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  <span>View Products</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {products.slice(0, 2).map((prod) => (
                  <Link
                    key={prod.slug}
                    href={`/products/${prod.slug}`}
                    className="block rounded-xl border border-line bg-surface p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-accent-hover/50 hover:shadow-md"
                  >
                    <div className="grid gap-4 sm:grid-cols-3 sm:items-center">
                      <PlaceholderFrame
                        src={prod.imageUrl}
                        alt={prod.name}
                        placeholderLabel={prod.imagePlaceholder}
                        aspect="square"
                      />
                      <div className="space-y-2 sm:col-span-2">
                        <span className="inline-block rounded bg-mint-soft px-2 py-0.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ink">
                          {prod.category}
                        </span>
                        <h3 className="text-base font-semibold text-ink">
                          {prod.name}
                        </h3>
                        <p className="text-sm text-muted">
                          {prod.shortDescription}
                        </p>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Projects Preview */}
            <div className="space-y-6">
              <div className="flex items-end justify-between">
                <div>
                  <p className="font-mono text-xs font-semibold uppercase tracking-widest text-orchid">
                    Clients & Projects
                  </p>
                  <h2 className="mt-1 text-2xl font-bold text-ink">
                    Project Case Studies
                  </h2>
                </div>
                <Link
                  href="/projects"
                  className="inline-flex items-center gap-1 text-sm font-semibold text-accent hover:text-accent-hover"
                >
                  <span>View Projects</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>

              <div className="space-y-4">
                {projects.slice(0, 2).map((proj) => (
                  <Link
                    key={proj.slug}
                    href={`/projects/${proj.slug}`}
                    className="block rounded-xl border border-line bg-surface p-5 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-accent-hover/50 hover:shadow-md"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-xs font-semibold text-accent">
                          {proj.clientName}
                        </span>
                        <span className="rounded bg-accent-soft px-2 py-0.5 font-mono text-[11px] text-accent">
                          {proj.industry}
                        </span>
                      </div>
                      <h3 className="text-base font-semibold text-ink">
                        {proj.title}
                      </h3>
                      <p className="text-sm text-muted">{proj.summary}</p>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {proj.technologies.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-line bg-canvas px-2 py-0.5 font-mono text-[11px] text-ink/80"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Vibrant Gradient CTA */}
      <section
        className="py-16 text-white"
        style={{
          background:
            "linear-gradient(135deg, #542177 0%, #8E1EA2 58%, #D552A3 100%)",
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl font-bold text-white sm:text-3xl">
              Have a workflow or testing problem to solve?
            </h2>
            <p className="text-base text-white/85">
              Tell us about your processes, web applications, or data systems and our team will review the requirements with you.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2 rounded-lg bg-[#98E8DE] px-6 py-3 text-sm font-semibold text-[#1F142B] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-white"
          >
            <span>Discuss Your Project</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
