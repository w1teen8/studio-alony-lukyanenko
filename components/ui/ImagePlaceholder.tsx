import Image from "next/image";
import { Sparkles, type LucideIcon } from "lucide-react";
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

// Fixed glow positions we cycle through so a grid of tiles (portfolio,
// services) reads as a deliberate set rather than identical repeats.
const glowPosition = ["30% 25%", "70% 70%", "50% 15%"];

const iconSizeClass = {
  sm: "h-7 w-7 sm:h-8 sm:w-8",
  md: "h-9 w-9 sm:h-11 sm:w-11",
  lg: "h-14 w-14 sm:h-16 sm:w-16",
};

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
  /** Brand icon shown on the art-panel fallback used in place of a photo. */
  icon?: LucideIcon;
  iconSize?: keyof typeof iconSizeClass;
}

export function ImagePlaceholder({
  aspect = "square",
  label,
  src,
  alt,
  className,
  variantIndex = 0,
  priority = false,
  sizes = "(max-width: 768px) 100vw, 50vw",
  icon: Icon = Sparkles,
  iconSize = "md",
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

  return (
    <div
      className={cn(
        "group/art relative overflow-hidden rounded-luxury bg-black shadow-[inset_0_0_0_1px_rgba(200,169,107,0.22)]",
        aspectClass[aspect],
        className
      )}
      role="img"
      aria-label={alt ?? label}
    >
      {/* faint forest-green depth, opposite corner from the gold glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.55]"
        style={{
          background: "radial-gradient(closest-side, rgba(13,33,24,0.9), transparent 70%)",
          backgroundPosition: glowPosition[(variantIndex + 1) % glowPosition.length],
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.38]"
        style={{
          background: `radial-gradient(closest-side, rgba(200,169,107,0.28), transparent 72%)`,
          backgroundPosition: glowPosition[variantIndex % glowPosition.length],
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: "radial-gradient(circle, #C8A96B 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <Icon
          className={cn(
            iconSizeClass[iconSize],
            "text-gold/80 transition-transform duration-500 ease-luxury group-hover/art:scale-110"
          )}
          strokeWidth={1}
        />
      </div>
    </div>
  );
}
