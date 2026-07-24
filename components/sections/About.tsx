import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll, StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";

const pillars = [
  {
    n: "01",
    title: "Філософія",
    text: "Краса — це не маска, а найточніша версія себе. Ми працюємо так, щоб результат відчувався природним продовженням вас.",
  },
  {
    n: "02",
    title: "Якість",
    text: "Тільки професійні преміальні матеріали та перевірені технології — без компромісів у якості заради швидкості.",
  },
  {
    n: "03",
    title: "Увага до деталей",
    text: "Кожна процедура — це послідовність дрібниць, які разом створюють враження бездоганності.",
  },
  {
    n: "04",
    title: "Особистий підхід",
    text: "Перед кожною процедурою — розмова про ваші цілі, тип волосся чи шкіри та бажаний результат.",
  },
];

export function About() {
  return (
    <section id="about" className="relative overflow-hidden px-6 py-28 md:px-10 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-32 top-10 h-72 w-72 rounded-full bg-accent/25 blur-[100px] animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-gold/20 blur-[110px] animate-float"
        style={{ animationDelay: "2s" }}
      />

      <div className="relative mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Про студію</p>

        <h2 className="mt-6 max-w-4xl font-display text-4xl leading-[1.1] text-primary sm:text-5xl md:text-6xl">
          <SplitText
            as="span"
            text="Ми віримо, що впевненість — це"
            className="block"
            scrollTrigger
          />
          <SplitText
            as="span"
            text="найкраща прикраса."
            className="block text-secondary italic"
            scrollTrigger
            delay={0.15}
          />
        </h2>

        <RevealOnScroll delay={0.2}>
          <p className="mt-10 max-w-xl font-sans text-base leading-relaxed text-secondary md:text-lg">
            Studio Alony Lukyanenko — простір, створений для тих, хто цінує
            естетику без зайвого. Ми поєднуємо технічну майстерність із
            щирою турботою про кожну клієнтку.
          </p>
        </RevealOnScroll>

        <StaggerGroup className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
          {pillars.map((pillar) => (
            <StaggerItem key={pillar.n} className="border-t border-cardBorder pt-6">
              <span className="font-display text-sm text-gold">{pillar.n}</span>
              <h3 className="mt-4 font-display text-2xl text-primary">{pillar.title}</h3>
              <p className="mt-3 font-sans text-sm leading-relaxed text-secondary">
                {pillar.text}
              </p>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
