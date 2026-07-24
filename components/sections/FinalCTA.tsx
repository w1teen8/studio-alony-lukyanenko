import { SplitText } from "@/components/ui/SplitText";
import { MagneticButton } from "@/components/ui/MagneticButton";

const lines = ["Ваша краса", "заслуговує на", "виняткову турботу."];

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden bg-primary px-6 py-28 md:px-10 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/4 top-0 h-96 w-96 -translate-y-1/2 rounded-full bg-accent/20 blur-[120px] animate-float"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 right-1/4 h-96 w-96 translate-y-1/2 rounded-full bg-gold/25 blur-[120px] animate-float"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative mx-auto flex max-w-content flex-col items-center gap-10 text-center">
        <h2 className="font-display text-5xl leading-[1.05] text-background sm:text-6xl lg:text-7xl">
          {lines.map((line, i) => (
            <SplitText key={line} as="span" text={line} className="block" delay={i * 0.1} scrollTrigger />
          ))}
        </h2>

        <MagneticButton
          as="a"
          href="#booking"
          className="rounded-full bg-gold px-10 py-5 font-sans text-sm uppercase tracking-[0.14em] text-primary hover:bg-gold/90"
        >
          Записатися онлайн
        </MagneticButton>
      </div>
    </section>
  );
}
