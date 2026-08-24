import { Sparkles, Wind, Droplet } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { settings } from "@/lib/content";

const headline = ["Краса,", "що відчувається", "легкою."];

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-dark pb-16 pt-32 md:pb-24"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative mx-auto grid w-full max-w-content flex-1 grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-[1fr_1fr] lg:gap-10">
        {/* Left: editorial text block */}
        <div className="order-2 lg:order-1">
          <p className="font-sans text-xs uppercase tracking-[0.34em] text-gold">
            Краса • Впевненість • Гармонія
          </p>

          <h1 className="mt-6 font-display text-[13vw] leading-[0.98] text-cream sm:text-6xl lg:text-[4.6vw]">
            {headline.map((line, i) => (
              <SplitText key={line} as="span" text={line} className="block" delay={i * 0.08} />
            ))}
          </h1>

          <RevealOnScroll delay={0.5} y={16}>
            <p className="mt-8 max-w-sm font-sans text-base leading-relaxed text-cream/60">
              Б&apos;юті-послуги для вашої впевненості та бездоганного результату.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.65} y={16}>
            <a
              href="#booking"
              data-cursor="magnetic"
              className="group mt-10 inline-flex items-center gap-3 border-b border-gold/50 pb-2 font-sans text-sm uppercase tracking-[0.16em] text-cream transition-colors duration-300 hover:border-gold hover:text-gold"
            >
              Записатися онлайн
              <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1.5">
                →
              </span>
            </a>
          </RevealOnScroll>
        </div>

        {/* Right: asymmetric editorial image composition */}
        <div className="order-1 lg:order-2">
          <RevealOnScroll delay={0.15} y={24} className="relative mx-auto w-full max-w-[440px]">
            {/* main face image */}
            <div className="relative ml-auto w-[80%]">
              <ImagePlaceholder
                aspect="fill"
                label="Портрет клієнтки студії"
                src={settings.media.heroImage ?? undefined}
                alt="Крупний портрет обличчя — результат догляду в студії Alona Lukyanenko"
                className="aspect-[4/5] w-full shadow-elegant"
                priority
                icon={Sparkles}
                iconSize="lg"
                sizes="(max-width: 1024px) 80vw, 34vw"
              />

              {/* badge */}
              <div className="absolute -bottom-6 -right-6 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-gold/70 bg-dark text-center shadow-elegant sm:h-28 sm:w-28">
                <span className="font-display text-xl text-cream sm:text-2xl">10+</span>
                <span className="mt-0.5 px-2 font-sans text-[8px] uppercase leading-tight tracking-[0.14em] text-gold sm:text-[9px]">
                  років досвіду
                </span>
              </div>
            </div>

            {/* hair accent */}
            <div className="absolute -top-8 left-0 hidden w-[38%] xs:block sm:-top-10 sm:w-[36%]">
              <ImagePlaceholder
                aspect="fill"
                label="Догляд за волоссям"
                alt="Деталь: доглянуте волосся"
                className="aspect-square border-4 border-dark shadow-elegant sm:border-[6px]"
                icon={Wind}
                variantIndex={1}
                sizes="20vw"
              />
            </div>

            {/* body accent */}
            <div className="absolute bottom-6 left-[-4%] hidden w-[32%] xs:block sm:bottom-10 sm:w-[30%]">
              <ImagePlaceholder
                aspect="fill"
                label="Догляд за тілом"
                alt="Деталь: результат догляду за тілом"
                className="aspect-[3/4] border-4 border-dark shadow-elegant sm:border-[6px]"
                icon={Droplet}
                variantIndex={2}
                sizes="18vw"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
