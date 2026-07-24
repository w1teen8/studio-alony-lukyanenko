import {
  BadgeCheck,
  Gem,
  Cpu,
  Heart,
  ShieldCheck,
  Sofa,
  CalendarClock,
} from "lucide-react";
import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";

const features = [
  { icon: BadgeCheck, title: "Сертифіковані спеціалісти", text: "Кожен майстер регулярно підвищує кваліфікацію на міжнародних курсах." },
  { icon: Gem, title: "Преміальні матеріали", text: "Працюємо тільки з професійними брендами преміум-класу." },
  { icon: Cpu, title: "Сучасне обладнання", text: "Новітні технології для точних і безпечних процедур." },
  { icon: Heart, title: "Особистий підхід", text: "Індивідуальна консультація перед кожною процедурою." },
  { icon: ShieldCheck, title: "Стерилізація", text: "Повна стерилізація інструментів після кожного клієнта." },
  { icon: Sofa, title: "Комфорт", text: "Атмосфера, у якій хочеться затриматись і видихнути." },
  { icon: CalendarClock, title: "Онлайн-запис", text: "Обирайте зручний час у кілька кліків, без дзвінків." },
];

export function WhyUs() {
  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Чому ми</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="Стандарт, який відчувається" className="block" scrollTrigger />
        </h2>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <GlassCard className="h-full">
                <feature.icon className="h-6 w-6 text-gold" strokeWidth={1.25} />
                <h3 className="mt-5 font-display text-xl text-primary">{feature.title}</h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-secondary">
                  {feature.text}
                </p>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
