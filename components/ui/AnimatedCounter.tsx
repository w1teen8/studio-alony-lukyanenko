"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, animate } from "framer-motion";
import { cn } from "@/lib/utils";

interface AnimatedCounterProps {
  value: string;
  className?: string;
  duration?: number;
}

export function AnimatedCounter({ value, className, duration = 1.6 }: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px -10% 0px" });
  const [display, setDisplay] = useState(value.replace(/[0-9]/g, "0"));

  const numericMatch = value.match(/[\d.]+/);
  const numericValue = numericMatch ? parseFloat(numericMatch[0]) : null;

  useEffect(() => {
    if (!isInView || numericValue === null) {
      if (isInView) setDisplay(value);
      return;
    }
    const controls = animate(0, numericValue, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        const rounded = Number.isInteger(numericValue) ? Math.round(latest) : latest.toFixed(1);
        setDisplay(value.replace(/[\d.]+/, String(rounded)));
      },
    });
    return () => controls.stop();
  }, [isInView, numericValue, duration, value]);

  return (
    <span ref={ref} className={cn(className)}>
      {display}
    </span>
  );
}
