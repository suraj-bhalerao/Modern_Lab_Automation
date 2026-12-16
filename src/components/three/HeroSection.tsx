import Link from "next/link";
import Image from "next/image";
import { ArrowRight, MessageSquare } from "lucide-react";
import { companyInfo } from "@/data/company";

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden py-16 text-white sm:py-24 lg:py-28"
      style={{
        background:
          "linear-gradient(135deg, #3B1356 0%, #542177 52%, #8E1EA2 100%)",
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
          <div className="space-y-6 lg:col-span-7">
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

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/20 bg-white/10 p-2.5 shadow-2xl backdrop-blur-xs">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image
                  src="/images/office-3.jpg"
                  alt="Engineers collaborating in the Modern Lab of Automation workspace"
                  fill
                  priority
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 42vw"
                />
              </div>
              <div className="mt-3 grid grid-cols-2 gap-2 px-1 pb-1">
                {companyInfo.about.disciplines.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-lg bg-[#1F142B]/55 px-3 py-2"
                  >
                    <p className="text-xs font-semibold text-[#98E8DE]">
                      {item.title}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
