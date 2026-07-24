import { MapPin, Phone, Instagram, Clock } from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { settings } from "@/lib/content";

const cards = [
  {
    icon: MapPin,
    title: "Адреса",
    lines: [settings.contacts.address],
    href: settings.contacts.mapsUrl,
  },
  {
    icon: Phone,
    title: "Телефон",
    lines: [settings.contacts.phone],
    href: settings.contacts.phoneHref,
  },
  {
    icon: Instagram,
    title: "Instagram",
    lines: [settings.contacts.instagram],
    href: settings.contacts.instagramHref,
  },
];

export function Contacts() {
  return (
    <section id="contacts" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Контакти</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="Завітайте до нас" className="block" scrollTrigger />
        </h2>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="space-y-6">
            {cards.map((card) => (
              <GlassCard key={card.title} hover={false} className="flex items-start gap-5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/25">
                  <card.icon className="h-5 w-5 text-primary" strokeWidth={1.25} />
                </div>
                <div>
                  <p className="font-sans text-xs uppercase tracking-[0.14em] text-secondary">
                    {card.title}
                  </p>
                  <a
                    href={card.href}
                    target={card.title === "Адреса" ? "_blank" : undefined}
                    rel={card.title === "Адреса" ? "noreferrer" : undefined}
                    className="mt-1 block font-display text-lg text-primary transition-colors hover:text-gold"
                  >
                    {card.lines.join(", ")}
                  </a>
                </div>
              </GlassCard>
            ))}

            <GlassCard hover={false} className="flex items-start gap-5">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-accent/25">
                <Clock className="h-5 w-5 text-primary" strokeWidth={1.25} />
              </div>
              <div>
                <p className="font-sans text-xs uppercase tracking-[0.14em] text-secondary">
                  Часи роботи
                </p>
                <ul className="mt-1 space-y-1">
                  {settings.workingHours.map((wh) => (
                    <li key={wh.days} className="flex gap-3 font-sans text-sm text-primary">
                      <span className="w-16 text-secondary">{wh.days}</span>
                      {wh.hours}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </div>

          <RevealOnScroll delay={0.2} className="h-full min-h-[420px]">
            <div className="h-full min-h-[420px] overflow-hidden rounded-luxury border border-cardBorder shadow-soft">
              <iframe
                title="Карта — Studio Alony Lukyanenko"
                src={settings.contacts.mapEmbedUrl}
                className="h-full min-h-[420px] w-full grayscale transition-all duration-700 hover:grayscale-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
