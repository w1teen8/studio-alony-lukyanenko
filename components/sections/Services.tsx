import {
  Scissors,
  Palette,
  Sparkles,
  Wind,
  Hand,
  Footprints,
  Gem,
  Eye,
  Feather,
  Brush,
  Droplet,
  Layers,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { services } from "@/lib/content";

const iconMap: Record<string, LucideIcon> = {
  Scissors,
  Palette,
  Sparkles,
  Wind,
  Hand,
  Footprints,
  Gem,
  Eye,
  Feather,
  Brush,
  Droplet,
  Layers,
};

export function Services() {
  return (
    <section id="services" className="relative px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Послуги</p>
            <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
              <SplitText as="span" text="Повний спектр краси" className="block" scrollTrigger />
            </h2>
          </div>
          <RevealOnScroll delay={0.2}>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-secondary">
              Від стрижки до комплексних програм — кожна послуга виконується
              з увагою до найдрібніших деталей.
            </p>
          </RevealOnScroll>
        </div>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <StaggerItem key={service.id}>
                <GlassCard className="flex h-full flex-col">
                  <div className="flex h-14 w-14 items-center justify-center rounded-luxury-sm bg-accent/25">
                    <Icon className="h-6 w-6 text-primary" strokeWidth={1.25} />
                  </div>
                  <h3 className="mt-6 font-display text-2xl text-primary">{service.title}</h3>
                  <p className="mt-3 flex-1 font-sans text-sm leading-relaxed text-secondary">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center justify-between border-t border-cardBorder pt-5 font-sans text-xs uppercase tracking-[0.1em] text-secondary">
                    <span>{service.duration}</span>
                    <span className="text-primary">{service.priceFrom}</span>
                  </div>
                  <a
                    href="#booking"
                    data-cursor="magnetic"
                    className="mt-6 flex items-center gap-2 font-sans text-sm text-primary transition-colors hover:text-gold"
                  >
                    Записатися
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </a>
                </GlassCard>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
