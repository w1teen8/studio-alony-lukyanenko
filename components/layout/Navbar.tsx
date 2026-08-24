"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#services", label: "Послуги" },
  { href: "#services", label: "Прайс" },
  { href: "#portfolio", label: "Портфоліо" },
  { href: "#testimonials", label: "Відгуки" },
  { href: "#booking", label: "Контакти" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-[70] transition-all duration-500 ease-luxury",
          scrolled ? "glass py-4" : "bg-transparent py-7"
        )}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 md:px-10">
          <a href="#hero" className="leading-none">
            <span className="block font-display text-lg tracking-[0.1em] text-cream md:text-xl">
              ALONA
            </span>
            <span className="block font-display text-lg tracking-[0.1em] text-cream md:text-xl">
              LUKYANENKO
            </span>
            <span className="mt-1 block font-sans text-[9px] uppercase tracking-[0.32em] text-gold">
              Beauty Studio
            </span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                data-cursor="magnetic"
                className="font-sans text-[13px] uppercase tracking-[0.12em] text-cream/75 transition-colors hover:text-gold"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <a
              href="#booking"
              data-cursor="magnetic"
              className="group inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-2.5 font-sans text-[13px] uppercase tracking-[0.12em] text-cream transition-colors duration-300 hover:border-gold hover:bg-gold/10"
            >
              Записатися
              <ArrowRight className="h-3.5 w-3.5 text-gold transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.5} />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream lg:hidden"
            aria-label="Відкрити меню"
            aria-expanded={menuOpen}
          >
            <Menu className="h-5 w-5" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[95] flex flex-col bg-dark px-6 py-7"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg tracking-[0.08em] text-cream">
                ALONA <span className="text-gold">LUKYANENKO</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cream/25 text-cream"
                aria-label="Закрити меню"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-16 flex flex-1 flex-col justify-center gap-2">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-cream/10 py-4 font-display text-3xl text-cream"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="rounded-full border border-gold px-7 py-4 text-center font-sans text-sm uppercase tracking-[0.12em] text-cream"
            >
              Записатися онлайн
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
