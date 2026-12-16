import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { products, getProductBySlug } from "@/data/products";
import { PlaceholderFrame } from "@/components/ui/PlaceholderFrame";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const prod = getProductBySlug(slug);
  if (!prod) return { title: "Product Not Found" };
  return {
    title: prod.name,
    description: prod.shortDescription,
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const prod = getProductBySlug(slug);
  if (!prod) notFound();

  return (
    <div className="bg-canvas py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex min-h-[36px] items-center gap-2 text-sm font-medium text-accent hover:text-accent-hover"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Products</span>
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          {/* Product Visual */}
          <div className="lg:col-span-6">
            <PlaceholderFrame
              src={prod.imageUrl}
              alt={prod.name}
              placeholderLabel={prod.imagePlaceholder}
              aspect="video"
            />
          </div>

          {/* Product Details */}
          <div className="space-y-6 lg:col-span-6">
            <div>
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent">
                {prod.category}
              </span>
              <h1 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">
                {prod.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                {prod.fullDescription}
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Key Features
              </h2>
              <ul className="space-y-2 text-sm text-ink/85">
                {prod.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-accent">
                Specifications
              </h2>
              <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                <table className="w-full text-left text-sm">
                  <tbody className="divide-y divide-line">
                    {prod.specifications.map((spec) => (
                      <tr key={spec.label}>
                        <th className="bg-surface-alt px-4 py-3 font-mono text-xs font-medium text-muted">
                          {spec.label}
                        </th>
                        <td className="px-4 py-3 text-ink">{spec.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-2">
              <Link
                href="/contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-medium text-white hover:bg-accent-hover"
              >
                <span>Request Product Information</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
