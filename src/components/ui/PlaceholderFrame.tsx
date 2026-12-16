import Image from "next/image";
import { Camera } from "lucide-react";

interface PlaceholderFrameProps {
  src?: string;
  alt: string;
  placeholderLabel: string;
  code?: string;
  aspect?: "video" | "square" | "portrait" | "wide";
  className?: string;
}

const aspectClasses = {
  video: "aspect-video",
  square: "aspect-square",
  portrait: "aspect-[4/5]",
  wide: "aspect-[16/9]",
};

export function PlaceholderFrame({
  src,
  alt,
  placeholderLabel,
  code,
  aspect = "video",
  className = "",
}: PlaceholderFrameProps) {
  if (src) {
    return (
      <div
        className={`relative overflow-hidden rounded-lg border border-line bg-surface-alt ${aspectClasses[aspect]} ${className}`}
      >
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={placeholderLabel}
      className={`relative flex flex-col items-center justify-center overflow-hidden rounded-lg border border-dashed border-line bg-surface-alt p-6 text-center text-muted ${aspectClasses[aspect]} ${className}`}
    >
      {code && (
        <span className="mb-2 rounded bg-surface px-2 py-0.5 font-mono text-[11px] font-medium text-muted shadow-2xs">
          {code}
        </span>
      )}
      <Camera className="mb-2 h-5 w-5 text-muted/70" strokeWidth={1.5} />
      <p className="max-w-[230px] text-xs leading-relaxed text-muted">
        {placeholderLabel}
      </p>
    </div>
  );
}
