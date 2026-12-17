interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
}

export function PageHeader({ eyebrow, title, description }: PageHeaderProps) {
  return (
    <section
      className="border-b border-line py-14 text-white sm:py-20"
      style={{
        background:
          "linear-gradient(135deg, #09090B 0%, #170E22 55%, #3B1356 100%)",
      }}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl space-y-3">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-[#98E8DE]">
            {eyebrow}
          </p>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-relaxed text-white/80 sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
