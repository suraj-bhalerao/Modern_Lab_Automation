import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHeader } from "@/components/ui/PageHeader";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";
import { products } from "@/data/products";

export const metadata: Metadata = {
  title: "Our Products",
  description:
    "Testing frameworks, automation utilities, and data platforms from Modern Lab of Automation.",
};

export default function ProductsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Our Products"
        title="Testing frameworks, automation tools, and data utilities."
        description="Dedicated software platforms, QA frameworks, and workflow utilities built by Modern Lab of Automation."
      />

      <section className="bg-canvas py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {products.map((prod) => (
              <article
                key={prod.slug}
                className="flex flex-col justify-between rounded-xl border border-line bg-surface p-6 transition-colors hover:border-accent/40"
              >
                <div className="space-y-4">
                  <PlaceholderFrame
                    src={prod.imageUrl}
                    alt={prod.name}
                    placeholderLabel={prod.imagePlaceholder}
                    aspect="video"
                  />

                  <span className="inline-block font-mono text-xs uppercase tracking-wider text-accent">
                    {prod.category}
                  </span>

                  <h2 className="text-xl font-semibold text-ink">{prod.name}</h2>
                  <p className="text-sm leading-relaxed text-muted">
                    {prod.shortDescription}
                  </p>

                  <div className="flex flex-wrap gap-1.5">
                    {prod.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-line bg-canvas px-2.5 py-1 font-mono text-xs text-ink/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 border-t border-line pt-4">
                  <Link
                    href={`/products/${prod.slug}`}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
                  >
                    <span>View Product Details</span>
                    <ArrowUpRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
