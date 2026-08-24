"use client";

import { useCallback, useRef, useState } from "react";
import { MoveHorizontal, Circle, Sparkles } from "lucide-react";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function BeforeAfter() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [percent, setPercent] = useState(50);
  const dragging = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const ratio = ((clientX - rect.left) / rect.width) * 100;
    setPercent(Math.min(100, Math.max(0, ratio)));
  }, []);

  function onPointerDown(e: React.PointerEvent) {
    dragging.current = true;
    (e.target as Element).setPointerCapture?.(e.pointerId);
    updateFromClientX(e.clientX);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!dragging.current) return;
    updateFromClientX(e.clientX);
  }
  function onPointerUp() {
    dragging.current = false;
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowLeft") setPercent((p) => Math.max(0, p - 4));
    if (e.key === "ArrowRight") setPercent((p) => Math.min(100, p + 4));
  }

  return (
    <section className="bg-surface px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-content">
        <div className="text-center">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Результат</p>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
            <SplitText as="span" text="Зміни, які видно" className="block" scrollTrigger />
          </h2>
          <RevealOnScroll delay={0.15}>
            <p className="mx-auto mt-5 max-w-md font-sans text-sm leading-relaxed text-ink/55">
              Природний результат без надмірності.
            </p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.2} className="mt-14">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Порівняння до і після, перетягніть щоб побачити різницю"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(percent)}
            onKeyDown={onKeyDown}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerLeave={onPointerUp}
            className="relative mx-auto aspect-[16/10] w-full max-w-3xl touch-none select-none overflow-hidden rounded-luxury shadow-elegant outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {/* "after" — black base, gold glow and gold icon, vivid */}
            <div className="absolute inset-0 flex items-center justify-center bg-black">
              <div
                className="pointer-events-none absolute inset-0 opacity-70"
                style={{
                  background: "radial-gradient(closest-side, rgba(200,169,107,0.32), transparent 72%)",
                  backgroundPosition: "65% 40%",
                  backgroundRepeat: "no-repeat",
                }}
              />
              <Sparkles className="relative h-14 w-14 text-gold/85" strokeWidth={1} />
            </div>

            {/* "before" — same black base, muted forest glow only, no gold — clipped to the handle */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}
            >
              <div className="absolute inset-0 flex h-full w-full items-center justify-center bg-black">
                <div
                  className="pointer-events-none absolute inset-0 opacity-60"
                  style={{
                    background: "radial-gradient(closest-side, rgba(13,33,24,0.9), transparent 70%)",
                    backgroundPosition: "35% 60%",
                    backgroundRepeat: "no-repeat",
                  }}
                />
                <div
                  className="pointer-events-none absolute inset-0 opacity-20"
                  style={{
                    backgroundImage: "radial-gradient(circle, #F3EBDD 1px, transparent 1px)",
                    backgroundSize: "22px 22px",
                  }}
                />
                <Circle className="relative h-14 w-14 text-cream/25" strokeWidth={1} />
              </div>
            </div>

            <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-dark/70 px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-cream">
              До
            </span>
            <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-dark/70 px-4 py-1.5 font-sans text-[11px] uppercase tracking-[0.14em] text-cream">
              Після
            </span>

            <div
              className="pointer-events-none absolute inset-y-0 w-[2px] bg-cream"
              style={{ left: `${percent}%` }}
            >
              <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-gold bg-dark text-gold shadow-elegant">
                <MoveHorizontal className="h-4 w-4" strokeWidth={1.5} />
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
