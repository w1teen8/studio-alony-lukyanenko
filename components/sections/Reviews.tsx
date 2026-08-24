"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { reviews } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const total = reviews.length;

  function go(dir: 1 | -1) {
    setIndex((i) => (i + dir + total) % total);
  }

  const current = reviews[index];
  const prev = reviews[(index - 1 + total) % total];
  const next = reviews[(index + 1) % total];

  return (
    <section id="testimonials" className="bg-bg px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-content">
        <div className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Відгуки</p>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            <SplitText as="span" text="Що кажуть клієнти" className="block" scrollTrigger />
          </h2>
        </div>

        <RevealOnScroll delay={0.15}>
          <div className="mt-16 flex items-center justify-center gap-3 sm:gap-6 lg:gap-10">
            <button
              type="button"
              onClick={() => go(-1)}
              data-cursor="magnetic"
              aria-label="Попередній відгук"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-gold sm:h-12 sm:w-12"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>

            <button
              type="button"
              onClick={() => go(-1)}
              data-cursor="magnetic"
              className="hidden w-40 shrink-0 text-left opacity-40 transition-opacity duration-300 hover:opacity-70 lg:block"
            >
              <p className="font-display text-base text-ink line-clamp-3">{prev.text}</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.1em] text-ink/50">{prev.name}</p>
            </button>

            <div className="relative min-h-[280px] w-full max-w-xl sm:min-h-[240px]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -16 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="text-center"
                >
                  <Quote className="mx-auto h-8 w-8 text-gold/50" strokeWidth={1.25} />
                  <p className="mx-auto mt-6 max-w-lg font-display text-2xl leading-relaxed text-ink sm:text-3xl">
                    {current.text}
                  </p>
                  <div className="mt-6 flex items-center justify-center gap-1">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-gold text-gold" strokeWidth={0} />
                    ))}
                  </div>
                  <p className="mt-5 font-sans text-base text-ink">{current.name}</p>
                  <p className="font-sans text-xs uppercase tracking-[0.1em] text-ink/45">
                    {current.service}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => go(1)}
              data-cursor="magnetic"
              className="hidden w-40 shrink-0 text-right opacity-40 transition-opacity duration-300 hover:opacity-70 lg:block"
            >
              <p className="font-display text-base text-ink line-clamp-3">{next.text}</p>
              <p className="mt-2 font-sans text-xs uppercase tracking-[0.1em] text-ink/50">{next.name}</p>
            </button>

            <button
              type="button"
              onClick={() => go(1)}
              data-cursor="magnetic"
              aria-label="Наступний відгук"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors hover:border-gold hover:text-gold sm:h-12 sm:w-12"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>

          <div className="mt-10 flex items-center justify-center gap-2">
            {reviews.map((r, i) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Показати відгук ${i + 1}`}
                aria-current={i === index}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  i === index ? "w-6 bg-gold" : "w-1.5 bg-ink/20 hover:bg-ink/40"
                )}
              />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
