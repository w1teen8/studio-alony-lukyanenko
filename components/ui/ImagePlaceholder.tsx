import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { withBasePath } from "@/lib/basePath";

type Aspect =
  | "portrait"
  | "square"
  | "landscape"
  | "hero"
  | "wide"
  | "tall"
  | "fill";

const aspectClass: Record<Aspect, string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-square",
  landscape: "aspect-[4/3]",
  wide: "aspect-[16/9]",
  tall: "aspect-[3/5]",
  hero: "aspect-[4/5] md:aspect-[16/10]",
  fill: "h-full w-full",
};

const gradientVariants = [
  "from-gold/25 via-surface to-dark/10",
  "from-dark/15 via-surface to-gold/20",
  "from-gold/15 via-bg to-dark/15",
];

interface ImagePlaceholderProps {
  aspect?: Aspect;
  label: string;
  file?: string;
  src?: string;
  alt?: string;
  className?: string;
  variantIndex?: number;
  priority?: boolean;
  sizes?: string;
}

export function ImagePlaceholder({
  aspect = "square",
  label,
  file,
  src,
  alt,
  className,
  variantIndex = 0,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
}: ImagePlaceholderProps) {
  if (src) {
    return (
      <div
        className={cn(
          "relative overflow-hidden rounded-luxury",
          aspectClass[aspect],
          className
        )}
      >
        <Image
          src={withBasePath(src)}
          alt={alt ?? label}
          fill
          priority={priority}
          className="object-cover"
          sizes={sizes}
        />
      </div>
    );
  }

  const gradient = gradientVariants[variantIndex % gradientVariants.length];

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-luxury border border-ink/10",
        "bg-gradient-to-br",
        gradient,
        aspectClass[aspect],
        className
      )}
      role="img"
      aria-label={alt ?? label}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle, #12241C 1px, transparent 1px)",
          backgroundSize: "18px 18px",
        }}
      />
      <div
        className="pointer-events-none absolute -inset-1/3 opacity-40 blur-3xl"
        style={{
          background:
            "radial-gradient(closest-side, rgba(200,169,107,0.35), transparent)",
        }}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-6 text-center">
        <ImageIcon className="h-6 w-6 text-ink/30" strokeWidth={1.25} aria-hidden />
        <span className="max-w-[80%] font-sans text-[11px] uppercase tracking-[0.18em] text-ink/50">
          {label}
        </span>
      </div>
      {file && (
        <span className="absolute bottom-3 right-4 font-sans text-[10px] tracking-wide text-ink/25">
          {file}
        </span>
      )}
    </div>
  );
}
