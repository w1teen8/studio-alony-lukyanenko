import { Cpu, ShieldCheck, Fingerprint, Gem } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";

const benefits = [
  { icon: Cpu, title: "Сучасні технології" },
  { icon: ShieldCheck, title: "Стерильність та безпека" },
  { icon: Fingerprint, title: "Індивідуальний підхід" },
  { icon: Gem, title: "Висока якість матеріалів" },
];

export function Benefits() {
  return (
    <section aria-label="Переваги студії" className="relative -mt-px bg-surface px-6 py-10 md:px-10 md:py-14">
      <StaggerGroup className="mx-auto grid max-w-content grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4 lg:gap-10">
        {benefits.map((item) => (
          <StaggerItem key={item.title}>
            <div className="flex items-center gap-4">
              <item.icon className="h-6 w-6 shrink-0 text-gold" strokeWidth={1.1} />
              <span className="font-sans text-[13px] uppercase leading-tight tracking-[0.08em] text-ink/80">
                {item.title}
              </span>
            </div>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </section>
  );
}
