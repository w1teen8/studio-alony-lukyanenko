import { Instagram, ArrowUpRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { StaggerGroup, StaggerItem } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { team } from "@/lib/content";

export function Team() {
  return (
    <section id="team" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Команда</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="Майстри, яким довіряють" className="block" scrollTrigger />
        </h2>

        <StaggerGroup className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <StaggerItem key={member.id}>
              <div className="group">
                <ImagePlaceholder
                  aspect="portrait"
                  label={member.name}
                  file={member.file}
                  src={member.src}
                  variantIndex={i}
                  className="w-full"
                />
                <div className="mt-5">
                  <h3 className="font-display text-xl text-primary">{member.name}</h3>
                  <p className="mt-1 font-sans text-sm text-secondary">{member.role}</p>
                  <p className="mt-0.5 font-sans text-xs uppercase tracking-[0.1em] text-gold">
                    {member.experience}
                  </p>
                  <p className="mt-3 font-sans text-sm leading-relaxed text-secondary">
                    {member.bio}
                  </p>
                  <div className="mt-5 flex items-center gap-4">
                    <a
                      href={member.instagram}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Instagram ${member.name}`}
                      data-cursor="magnetic"
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-cardBorder text-primary transition-colors hover:border-primary/40"
                    >
                      <Instagram className="h-4 w-4" strokeWidth={1.5} />
                    </a>
                    <a
                      href="#booking"
                      data-cursor="magnetic"
                      className="flex items-center gap-1.5 font-sans text-sm text-primary transition-colors hover:text-gold"
                    >
                      Записатися
                      <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </a>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
}
