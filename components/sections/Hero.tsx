import { Star, ChevronDown } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SplitText } from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { settings } from "@/lib/content";

const headline = ["Краса,", "що здається", "легкою."];

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col overflow-hidden pb-10 pt-32"
    >
      <div className="absolute inset-0 -z-10">
        <ImagePlaceholder
          aspect="hero"
          label="Фото: героїня студії, натуральне світло"
          file="hero-main.jpg"
          src={settings.media.heroImage ?? undefined}
          className="h-full w-full rounded-none border-none"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-background/40" />
      </div>

      <div className="mx-auto flex w-full max-w-content flex-1 flex-col justify-end gap-10 px-6 md:px-10">
        <h1 className="font-display text-[15vw] leading-[0.95] text-primary sm:text-[10vw] lg:text-[7.5vw]">
          {headline.map((line, i) => (
            <SplitText
              key={line}
              as="span"
              text={line}
              className="block"
              delay={i * 0.08}
            />
          ))}
        </h1>

        <RevealOnScroll delay={0.5} y={16}>
          <p className="max-w-md font-sans text-base leading-relaxed text-secondary md:text-lg">
            {settings.brand.name} — сучасна студія краси, де естетика,
            точність та професійний догляд поєднуються в одному досвіді.
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.65} y={16}>
          <div className="flex flex-wrap items-center gap-4">
            <MagneticButton
              as="a"
              href="#booking"
              className="rounded-full bg-primary px-8 py-4 font-sans text-sm uppercase tracking-[0.12em] text-background hover:bg-primary/90"
            >
              Записатися онлайн
            </MagneticButton>
            <MagneticButton
              as="a"
              href="#portfolio"
              className="rounded-full border border-primary/20 px-8 py-4 font-sans text-sm uppercase tracking-[0.12em] text-primary hover:border-primary/50"
            >
              Переглянути портфоліо
            </MagneticButton>
          </div>
        </RevealOnScroll>

        <RevealOnScroll delay={0.8} y={16}>
          <div className="flex flex-wrap items-center gap-x-12 gap-y-6 border-t border-cardBorder pt-8">
            <div className="flex items-center gap-1.5" aria-label="Рейтинг 5 з 5">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-gold text-gold" strokeWidth={0} />
              ))}
            </div>
            {settings.stats.map((stat) => (
              <div key={stat.label}>
                <AnimatedCounter
                  value={stat.value}
                  className="font-display text-2xl text-primary md:text-3xl"
                />
                <p className="mt-1 font-sans text-xs uppercase tracking-[0.14em] text-secondary">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </RevealOnScroll>
      </div>

      <a
        href="#about"
        aria-label="Прогорнути далі"
        className="relative mx-auto mt-10 hidden flex-col items-center gap-2 text-secondary md:flex"
      >
        <span className="font-sans text-[10px] uppercase tracking-[0.3em]">Прокрутіть</span>
        <ChevronDown className="h-4 w-4 animate-bounce" strokeWidth={1.25} />
      </a>
    </section>
  );
}
