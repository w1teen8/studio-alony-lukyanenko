import { GlassCard } from "@/components/ui/GlassCard";
import { StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { prices } from "@/lib/content";

export function Pricing() {
  return (
    <section id="pricing" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Ціни</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="Прозорий прайс" className="block" scrollTrigger />
        </h2>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {prices.map((category) => (
            <StaggerItem key={category.category}>
              <GlassCard hover={false}>
                <h3 className="font-display text-2xl text-primary">{category.category}</h3>
                <ul className="mt-6 space-y-5">
                  {category.items.map((item) => (
                    <li key={item.name} className="flex items-baseline gap-3">
                      <div className="flex flex-col">
                        <span className="font-sans text-sm text-primary">{item.name}</span>
                        <span className="font-sans text-xs uppercase tracking-[0.08em] text-secondary">
                          {item.duration}
                        </span>
                      </div>
                      <span className="flex-1 border-b border-dotted border-cardBorder translate-y-[-2px]" />
                      <span className="font-display text-base text-gold">{item.price}</span>
                    </li>
                  ))}
                </ul>
              </GlassCard>
            </StaggerItem>
          ))}
        </StaggerGroup>

        <p className="mt-10 font-sans text-xs text-secondary">
          Ціни орієнтовні та можуть відрізнятись залежно від довжини волосся,
          складності роботи та обраних матеріалів. Точну вартість підтвердить майстер під час консультації.
        </p>
      </div>
    </section>
  );
}
