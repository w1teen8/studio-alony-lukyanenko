"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "#home", label: "Головна" },
  { href: "#services", label: "Послуги" },
  { href: "#portfolio", label: "Портфоліо" },
  { href: "#about", label: "Про нас" },
  { href: "#team", label: "Команда" },
  { href: "#reviews", label: "Відгуки" },
  { href: "#faq", label: "FAQ" },
  { href: "#contacts", label: "Контакти" },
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
          scrolled ? "glass py-4 shadow-soft" : "bg-transparent py-7"
        )}
      >
        <div className="mx-auto flex max-w-content items-center justify-between px-6 md:px-10">
          <a href="#home" className="font-display text-lg tracking-[0.08em] text-primary md:text-xl">
            Alony <span className="text-gold">Lukyanenko</span>
          </a>

          <nav className="hidden items-center gap-8 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-cursor="magnetic"
                className="font-sans text-[13px] uppercase tracking-[0.12em] text-primary/80 transition-colors hover:text-primary"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:block">
            <MagneticButton
              as="a"
              href="#booking"
              className="rounded-full bg-primary px-7 py-3 font-sans text-[13px] uppercase tracking-[0.12em] text-background hover:bg-primary/90"
            >
              Записатися онлайн
            </MagneticButton>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cardBorder lg:hidden"
            aria-label="Відкрити меню"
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
            className="fixed inset-0 z-[95] flex flex-col bg-background px-6 py-7"
          >
            <div className="flex items-center justify-between">
              <span className="font-display text-lg tracking-[0.08em] text-primary">
                Alony <span className="text-gold">Lukyanenko</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-cardBorder"
                aria-label="Закрити меню"
              >
                <X className="h-5 w-5" strokeWidth={1.5} />
              </button>
            </div>

            <nav className="mt-16 flex flex-1 flex-col justify-center gap-2">
              {navItems.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  className="border-b border-cardBorder py-4 font-display text-3xl text-primary"
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>

            <a
              href="#booking"
              onClick={() => setMenuOpen(false)}
              className="rounded-full bg-primary px-7 py-4 text-center font-sans text-sm uppercase tracking-[0.12em] text-background"
            >
              Записатися онлайн
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
