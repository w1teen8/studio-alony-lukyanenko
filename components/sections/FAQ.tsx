import { Accordion } from "@/components/ui/Accordion";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { faq } from "@/lib/content";

export function FAQ() {
  return (
    <section id="faq" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">FAQ</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
              <SplitText as="span" text="Питання, що" className="block" scrollTrigger />
              <SplitText as="span" text="ставлять часто" className="block" scrollTrigger delay={0.1} />
            </h2>
            <RevealOnScroll delay={0.2}>
              <p className="mt-6 max-w-xs font-sans text-sm leading-relaxed text-secondary">
                Не знайшли відповідь на своє питання? Напишіть нам в Instagram —
                відповідаємо протягом дня.
              </p>
            </RevealOnScroll>
          </div>

          <RevealOnScroll delay={0.15}>
            <Accordion items={faq} />
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
