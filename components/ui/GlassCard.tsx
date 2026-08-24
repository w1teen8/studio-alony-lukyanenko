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
        "group relative rounded-luxury border border-ink/10 bg-surface p-8 shadow-soft",
        hover &&
          "transition-all duration-500 ease-luxury hover:-translate-y-1.5 hover:shadow-elegant hover:border-gold/40",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
