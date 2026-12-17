import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { companyInfo } from "@/data/company";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden border-b border-line py-16 text-white sm:py-24 lg:py-28"
      style={{
        background:
          "linear-gradient(135deg, #09090B 0%, #160D21 55%, #3D1459 100%)",
      }}
    >
      {/* Subtle decorative glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full opacity-25 blur-3xl"
        style={{ background: "#D552A3" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full opacity-15 blur-3xl"
        style={{ background: "#98E8DE" }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-6">
            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
              {companyInfo.name}
            </h1>

            <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-[#98E8DE] backdrop-blur-xs sm:text-base">
              <span className="h-2 w-2 rounded-full bg-[#98E8DE]" />
              <span>{companyInfo.tagline}</span>
            </p>

            <p className="max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
              {companyInfo.heroSubtitle}
            </p>

            <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap sm:items-center">
              <Link
                href="/capabilities"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#98E8DE] px-6 py-3 text-sm font-semibold text-[#1F142B] shadow-sm transition-transform hover:-translate-y-0.5 hover:bg-white"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-xs transition-colors hover:bg-white/20"
              >
                <MessageSquare className="h-4 w-4 text-[#98E8DE]" />
                <span>Discuss Your Project</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-xl">
              {/* Soft offset accent frame behind the photo */}
              <div
                aria-hidden="true"
                className="absolute -bottom-3 -right-3 h-full w-full rounded-2xl border border-[#98E8DE]/35 bg-[#98E8DE]/10"
              />

              {/* Main clean photo frame */}
              <div className="relative aspect-[16/11] overflow-hidden rounded-2xl border border-white/20 shadow-2xl">
                <Image
                  src="/images/office-3.jpg"
                  alt="Engineers collaborating in the Modern Lab of Automation workspace"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Subtle bottom gradient for clean caption legibility */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#1F142B]/80 via-[#1F142B]/15 to-transparent"
                />

                {/* Minimal floating caption bar */}
                <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/15 bg-[#1F142B]/65 px-4 py-2.5 backdrop-blur-md">
                  <span className="text-xs font-medium text-white sm:text-sm">
                    Automation • Web Testing • Data Pipelines
                  </span>
                  <span className="rounded-full bg-[#98E8DE]/20 px-2.5 py-0.5 font-mono text-[11px] font-medium text-[#98E8DE]">
                    Baner, Pune
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
