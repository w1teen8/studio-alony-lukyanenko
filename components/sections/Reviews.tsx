"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { reviews } from "@/lib/content";

export function Reviews() {
  const scrollRef = useRef<HTMLDivElement>(null);

  function scroll(direction: 1 | -1) {
    scrollRef.current?.scrollBy({ left: direction * 400, behavior: "smooth" });
  }

  return (
    <section id="reviews" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Відгуки</p>
            <h2 className="mt-6 max-w-xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
              <SplitText as="span" text="Слова наших клієнток" className="block" scrollTrigger />
            </h2>
          </div>
          <div className="hidden gap-3 md:flex">
            <button
              type="button"
              onClick={() => scroll(-1)}
              aria-label="Попередній відгук"
              data-cursor="magnetic"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cardBorder text-primary transition-colors hover:border-primary/40"
            >
              <ChevronLeft className="h-5 w-5" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              aria-label="Наступний відгук"
              data-cursor="magnetic"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-cardBorder text-primary transition-colors hover:border-primary/40"
            >
              <ChevronRight className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        <RevealOnScroll delay={0.15}>
          <div
            ref={scrollRef}
            className="mt-14 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {reviews.map((review) => (
              <GlassCard
                key={review.id}
                hover={false}
                className="w-[85%] shrink-0 snap-start sm:w-[420px]"
              >
                <Quote className="h-7 w-7 text-gold/60" strokeWidth={1.25} />
                <p className="mt-5 font-display text-lg leading-relaxed text-primary md:text-xl">
                  {review.text}
                </p>
                <div className="mt-6 flex items-center gap-1">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-gold text-gold" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-4 font-sans text-sm text-primary">{review.name}</p>
                <p className="font-sans text-xs uppercase tracking-[0.1em] text-secondary">
                  {review.service}
                </p>
              </GlassCard>
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
