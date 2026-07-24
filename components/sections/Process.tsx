import { CalendarCheck, MessagesSquare, Wand2, Sparkle, HeartHandshake } from "lucide-react";
import { StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";

const steps = [
  { icon: CalendarCheck, title: "Запис", text: "Обираєте зручний час онлайн." },
  { icon: MessagesSquare, title: "Консультація", text: "Обговорюємо бажаний результат." },
  { icon: Wand2, title: "Процедура", text: "Виконуємо роботу з увагою до деталей." },
  { icon: Sparkle, title: "Результат", text: "Ви отримуєте той самий образ, що й мріяли." },
  { icon: HeartHandshake, title: "Догляд", text: "Даємо рекомендації для збереження ефекту." },
];

export function Process() {
  return (
    <section className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Як це працює</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="П'ять кроків до результату" className="block" scrollTrigger />
        </h2>

        <StaggerGroup className="relative mt-20 grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
          <div
            aria-hidden
            className="absolute left-0 right-0 top-6 hidden h-px bg-cardBorder lg:block"
          />
          {steps.map((step, i) => (
            <StaggerItem key={step.title} className="relative">
              <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-cardBorder bg-background">
                <step.icon className="h-5 w-5 text-gold" strokeWidth={1.25} />
              </div>
              <span className="mt-5 block font-display text-sm text-secondary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-display text-xl text-primary">{step.title}</h3>
              <p className="mt-2 font-sans text-sm leading-relaxed text-secondary">{step.text}</p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
