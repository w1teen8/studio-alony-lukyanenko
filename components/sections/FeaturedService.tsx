import { Droplet } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";

export function FeaturedService() {
  return (
    <section className="relative flex min-h-[92vh] items-stretch bg-surface">
      <div className="grid w-full grid-cols-1 lg:grid-cols-2">
        <RevealOnScroll y={0} className="relative min-h-[50vh] lg:min-h-full">
          <ImagePlaceholder
            aspect="fill"
            label="Ритуал догляду за обличчям"
            alt="Процедура професійного догляду за обличчям у студії"
            className="h-full w-full rounded-none border-none"
            icon={Droplet}
            iconSize="lg"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
        </RevealOnScroll>

        <div className="flex flex-col justify-center px-6 py-20 md:px-14 lg:px-20 lg:py-0">
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">
            01 / Догляд
          </p>
          <h2 className="mt-6 max-w-md font-display text-4xl leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
            <SplitText as="span" text="Ритуал для вашої" className="block" scrollTrigger />
            <SplitText as="span" text="шкіри" className="block" scrollTrigger delay={0.1} />
          </h2>
          <RevealOnScroll delay={0.2}>
            <p className="mt-8 max-w-sm font-sans text-base leading-relaxed text-ink/60">
              Професійний догляд, який допомагає повернути шкірі свіжість,
              сяйво та комфорт.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.3}>
            <p className="mt-8 font-display text-2xl text-ink">від 800 грн</p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.4}>
            <a
              href="#booking"
              data-cursor="magnetic"
              className="mt-10 inline-flex w-fit items-center gap-3 rounded-full bg-dark px-8 py-4 font-sans text-sm uppercase tracking-[0.12em] text-cream transition-colors hover:bg-darkAlt"
            >
              Записатися
              <span aria-hidden>→</span>
            </a>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
