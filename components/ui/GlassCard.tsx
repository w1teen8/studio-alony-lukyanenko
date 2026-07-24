import type { ReactNode, HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
}

export function GlassCard({ children, className, hover = true, ...props }: GlassCardProps) {
  return (
    <div
      className={cn(
        "group relative rounded-luxury border border-cardBorder bg-card p-8 shadow-soft backdrop-blur-md",
        hover &&
          "transition-all duration-500 ease-luxury hover:-translate-y-1.5 hover:shadow-elegant",
        className
      )}
      {...props}
    >
      {hover && (
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-luxury opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(140deg, rgba(200,164,105,0.35), transparent 40%, transparent 60%, rgba(215,183,200,0.35))",
            padding: 1,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />
      )}
      {children}
    </div>
  );
}
