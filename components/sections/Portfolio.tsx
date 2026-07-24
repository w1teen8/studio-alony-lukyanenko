"use client";

import { useMemo, useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Lightbox } from "@/components/ui/Lightbox";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { cn } from "@/lib/utils";
import { gallery } from "@/lib/content";
import type { GalleryItem } from "@/lib/types";

const categories: { id: GalleryItem["category"] | "all"; label: string }[] = [
  { id: "all", label: "Усі" },
  { id: "hair", label: "Волосся" },
  { id: "coloring", label: "Фарбування" },
  { id: "manicure", label: "Манікюр" },
  { id: "pedicure", label: "Педикюр" },
  { id: "eyebrows", label: "Брови" },
  { id: "before-after", label: "До / Після" },
];

export function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]["id"]>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "all" ? gallery : gallery.filter((item) => item.category === active)),
    [active]
  );

  return (
    <section id="portfolio" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Портфоліо</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
          <SplitText as="span" text="Результати, що говорять" className="block" scrollTrigger />
        </h2>

        <RevealOnScroll delay={0.2}>
          <div className="mt-12 flex gap-3 overflow-x-auto pb-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                data-cursor="magnetic"
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 font-sans text-xs uppercase tracking-[0.1em] transition-colors duration-300",
                  active === cat.id
                    ? "border-primary bg-primary text-background"
                    : "border-cardBorder text-secondary hover:border-primary/40 hover:text-primary"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <div className="mt-12 columns-2 gap-4 sm:columns-3 lg:columns-4">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className="mb-4 block w-full break-inside-avoid text-left"
              data-cursor="magnetic"
            >
              <ImagePlaceholder
                aspect={item.aspect}
                label={item.title}
                file={item.file}
                src={item.src}
                variantIndex={i}
                className="w-full transition-transform duration-500 ease-luxury hover:-translate-y-1"
              />
              <p className="mt-2 font-sans text-[11px] uppercase tracking-[0.1em] text-secondary">
                {item.title}
              </p>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        items={filtered}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={setLightboxIndex}
      />
    </section>
  );
}
