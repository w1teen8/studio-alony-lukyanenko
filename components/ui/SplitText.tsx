"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

interface SplitTextProps {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span" | "div";
  className?: string;
  wordClassName?: string;
  delay?: number;
  scrollTrigger?: boolean;
  stagger?: number;
}

export function SplitText({
  text,
  as = "h2",
  className,
  wordClassName,
  delay = 0,
  scrollTrigger = false,
  stagger = 0.05,
}: SplitTextProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const Tag = as;
  const words = text.split(" ");

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const targets = container.querySelectorAll<HTMLSpanElement>("[data-word-inner]");

    const ctx = gsap.context(() => {
      gsap.fromTo(
        targets,
        { yPercent: 110, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 1,
          stagger,
          delay,
          ease: "power4.out",
          scrollTrigger: scrollTrigger
            ? {
                trigger: container,
                start: "top 85%",
              }
            : undefined,
        }
      );
    }, container);

    return () => ctx.revert();
  }, [delay, scrollTrigger, stagger, words.length]);

  return (
    <Tag ref={containerRef as never} className={cn(className)}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.15em] align-bottom">
          <span data-word-inner className={cn("inline-block will-change-transform", wordClassName)}>
            {word}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
