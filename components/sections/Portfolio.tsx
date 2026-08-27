"use client";

import { useMemo, useState } from "react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { Lightbox } from "@/components/ui/Lightbox";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { cn } from "@/lib/utils";
import { gallery } from "@/lib/content";
import { categoryIcons } from "@/lib/categoryIcons";
import type { GalleryItem, GalleryTileSize } from "@/lib/types";

const categories: { id: GalleryItem["category"] | "all"; label: string }[] = [
  { id: "all", label: "Всі роботи" },
  { id: "brows", label: "Брови" },
  { id: "lashes", label: "Вії" },
  { id: "laser", label: "Лазерна епіляція" },
  { id: "face", label: "Догляд" },
];

const tileSpan: Record<GalleryTileSize, string> = {
  large: "sm:col-span-2 lg:col-span-2 lg:row-span-2",
  wide: "sm:col-span-2 lg:col-span-2",
  tall: "lg:row-span-2",
  medium: "",
  small: "",
};

export function Portfolio() {
  const [active, setActive] = useState<(typeof categories)[number]["id"]>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered = useMemo(
    () => (active === "all" ? gallery : gallery.filter((item) => item.category === active)),
    [active]
  );

  return (
    <section id="portfolio" className="bg-dark px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-content">
        <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Портфоліо</p>
        <h2 className="mt-6 max-w-2xl font-display text-4xl leading-[1.05] text-cream sm:text-5xl">
          <SplitText as="span" text="Наші роботи" className="block" scrollTrigger />
        </h2>

        <RevealOnScroll delay={0.2}>
          <div className="mt-12 flex gap-3 overflow-x-auto pb-2 no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                data-cursor="magnetic"
                className={cn(
                  "shrink-0 rounded-full border px-5 py-2.5 font-sans text-xs uppercase tracking-[0.1em] transition-colors duration-300",
                  active === cat.id
                    ? "border-gold bg-gold text-dark"
                    : "border-cream/20 text-cream/60 hover:border-gold/50 hover:text-cream"
                )}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </RevealOnScroll>

        <div className="mt-12 grid grid-flow-dense grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:auto-rows-[220px]">
          {filtered.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(i)}
              className={cn(
                "group relative block w-full overflow-hidden rounded-luxury text-left",
                tileSpan[item.size]
              )}
              data-cursor="magnetic"
              aria-label={`Відкрити фото: ${item.title}`}
            >
              <ImagePlaceholder
                aspect={item.size === "tall" ? "tall" : "square"}
                label={item.title}
                file={item.file}
                src={item.src}
                variantIndex={i}
                icon={categoryIcons[item.category]}
                iconSize={item.size === "large" ? "lg" : "md"}
                className="h-full w-full transition-transform duration-700 ease-luxury group-hover:scale-[1.05]"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-dark/70 via-dark/0 to-dark/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <p className="p-4 font-sans text-[11px] uppercase tracking-[0.1em] text-cream">
                  {item.title}
                </p>
              </div>
            </button>
          ))}
        </div>

        <RevealOnScroll delay={0.1} className="mt-12 flex justify-center">
          <a
            href="#booking"
            data-cursor="magnetic"
            className="inline-flex items-center gap-2 rounded-full border border-gold/60 px-7 py-3.5 font-sans text-[13px] uppercase tracking-[0.12em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
          >
            Переглянути всі роботи
            <span aria-hidden>→</span>
          </a>
        </RevealOnScroll>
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
