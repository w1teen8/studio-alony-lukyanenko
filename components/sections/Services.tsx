"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { SplitText } from "@/components/ui/SplitText";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { services } from "@/lib/content";
import { categoryIcons } from "@/lib/categoryIcons";

export function Services() {
  const [hovered, setHovered] = useState<string | null>(null);
  const activeService = services.find((s) => s.id === hovered) ?? null;

  return (
    <section id="services" className="bg-bg px-6 py-24 md:px-10 md:py-36">
      <div className="mx-auto max-w-content">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Послуги</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-ink sm:text-5xl">
              <SplitText as="span" text="Наші послуги" className="block" scrollTrigger />
            </h2>
          </div>
          <RevealOnScroll delay={0.2}>
            <p className="max-w-sm font-sans text-sm leading-relaxed text-ink/55">
              Наведіть курсор на послугу, щоб побачити результат — або
              одразу оберіть зручний час.
            </p>
          </RevealOnScroll>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1fr_320px]">
          <div onMouseLeave={() => setHovered(null)} className="border-b border-ink/10">
            {services.map((service, i) => (
              <a
                key={service.id}
                href="#booking"
                data-cursor="magnetic"
                onMouseEnter={() => setHovered(service.id)}
                className="group flex items-center justify-between gap-4 border-t border-ink/10 py-6 transition-colors duration-300 hover:bg-surface/60 md:py-8"
              >
                <div className="flex items-center gap-5 md:gap-10">
                  <span className="font-display text-sm text-gold md:text-base">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-display text-xl text-ink transition-colors duration-300 group-hover:text-gold sm:text-2xl md:text-4xl">
                    {service.title}
                  </span>
                </div>
                <div className="flex items-center gap-4 md:gap-10">
                  <span className="hidden font-sans text-sm text-ink/50 sm:inline">
                    {service.priceFrom}
                  </span>
                  <ArrowRight
                    className="h-5 w-5 text-ink/40 transition-all duration-300 group-hover:translate-x-1 group-hover:text-gold"
                    strokeWidth={1.5}
                  />
                </div>
              </a>
            ))}
          </div>

          {/* hover preview panel — desktop only */}
          <div className="relative hidden lg:block">
            <div className="sticky top-32 h-[380px] overflow-hidden rounded-luxury border border-dashed border-ink/15">
              <AnimatePresence mode="wait">
                {activeService ? (
                  <motion.div
                    key={activeService.id}
                    initial={{ opacity: 0, scale: 1.04 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="h-full w-full"
                  >
                    <ImagePlaceholder
                      aspect="fill"
                      label={activeService.title}
                      alt={activeService.title}
                      className="h-full w-full rounded-none border-none"
                      icon={categoryIcons[activeService.category]}
                      iconSize="lg"
                      sizes="320px"
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="empty"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex h-full items-center justify-center px-6 text-center"
                  >
                    <span className="font-sans text-[11px] uppercase tracking-[0.2em] text-ink/30">
                      Наведіть курсор на послугу
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
