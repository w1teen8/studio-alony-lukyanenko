import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function Philosophy() {
  return (
    <section className="relative overflow-hidden bg-dark px-6 py-32 md:py-48">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/[0.06] blur-[140px]"
      />

      <div className="relative mx-auto max-w-4xl text-center">
        <RevealOnScroll>
          <span aria-hidden className="mx-auto block h-px w-16 bg-gold/60" />
        </RevealOnScroll>

        <blockquote className="mt-12 font-display text-[8vw] leading-[1.22] text-cream sm:text-5xl lg:text-6xl">
          <SplitText
            as="span"
            text="«Краса — це не змінити себе."
            className="block"
            scrollTrigger
            stagger={0.02}
          />
          <SplitText
            as="span"
            text="Це побачити себе по-новому.»"
            className="block italic text-gold"
            scrollTrigger
            delay={0.2}
            stagger={0.02}
          />
        </blockquote>

        <RevealOnScroll delay={0.3}>
          <p className="mt-14 font-sans text-xs uppercase tracking-[0.36em] text-cream/50">
            Alona Lukyanenko Beauty Studio
          </p>
          <span aria-hidden className="mx-auto mt-8 block h-px w-16 bg-gold/60" />
        </RevealOnScroll>
      </div>
    </section>
  );
}
