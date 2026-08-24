import { Check, UserRound } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { settings } from "@/lib/content";

const points = [
  "Досвід та професіоналізм",
  "Індивідуальний підхід до кожного клієнта",
  "Преміальні матеріали",
  "Комфортна атмосфера",
];

export function WhyUs() {
  return (
    <section id="about" className="bg-bg px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-content">
        <div className="grid grid-cols-1 gap-x-12 gap-y-14 lg:grid-cols-[0.85fr_1fr_0.7fr]">
          {/* Portrait image */}
          <RevealOnScroll y={24} className="lg:row-span-2">
            <ImagePlaceholder
              aspect="portrait"
              label="Портрет Альони Лук'яненко в студії"
              alt="Альона Лук'яненко у своїй студії краси"
              className="h-full w-full shadow-elegant"
              icon={UserRound}
              iconSize="lg"
              sizes="(max-width: 1024px) 100vw, 32vw"
            />
          </RevealOnScroll>

          {/* Text */}
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Про студію</p>
            <h2 className="mt-6 max-w-md font-display text-4xl leading-[1.08] text-ink sm:text-5xl">
              <SplitText as="span" text="Студія Альони" className="block" scrollTrigger />
              <SplitText as="span" text="Лук'яненко" className="block" scrollTrigger delay={0.1} />
            </h2>

            <RevealOnScroll delay={0.2}>
              <p className="mt-8 max-w-md font-sans text-base leading-relaxed text-ink/65">
                Моя мета — підкреслити вашу природну красу, зберегти
                індивідуальність і забезпечити найвищу якість послуг.
              </p>
            </RevealOnScroll>

            <StaggerGroup className="mt-10 space-y-4">
              {points.map((point) => (
                <StaggerItem key={point}>
                  <div className="flex items-center gap-3">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gold/50 text-gold">
                      <Check className="h-3.5 w-3.5" strokeWidth={2} />
                    </span>
                    <span className="font-sans text-sm text-ink/80">{point}</span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>

            <RevealOnScroll delay={0.3}>
              <a
                href="#portfolio"
                data-cursor="magnetic"
                className="mt-10 inline-flex items-center gap-2 rounded-full bg-dark px-7 py-3.5 font-sans text-[13px] uppercase tracking-[0.12em] text-cream transition-colors hover:bg-darkAlt"
              >
                Дізнатися більше
                <span aria-hidden>→</span>
              </a>
            </RevealOnScroll>
          </div>

          {/* Stats panel */}
          <RevealOnScroll delay={0.15} y={24}>
            <div className="grid h-full grid-cols-2 gap-px overflow-hidden rounded-luxury bg-ink/10 shadow-elegant lg:grid-cols-1">
              {settings.stats.map((stat) => (
                <div key={stat.label} className="bg-dark px-6 py-8">
                  <AnimatedCounter value={stat.value} className="font-display text-3xl text-cream" />
                  <p className="mt-1.5 font-sans text-xs leading-snug text-cream/55">{stat.label}</p>
                </div>
              ))}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
