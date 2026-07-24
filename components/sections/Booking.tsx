"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { services, team } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full border-b border-cardBorder bg-transparent py-3 font-sans text-sm text-primary placeholder:text-secondary/60 outline-none transition-colors focus:border-gold";

export function Booking() {
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setStatus("submitting");
    setErrorMessage("");

    if (String(data.name ?? "").trim().length < 2 || String(data.phone ?? "").trim().length < 7) {
      setStatus("error");
      setErrorMessage("Перевірте, будь ласка, ім'я та номер телефону.");
      return;
    }

    // Сайт розміщено як статичний сайт (GitHub Pages), тому серверного
    // API немає. Заявка лише підтверджується клієнту — для реальної
    // інтеграції (Telegram-бот, CRM, email-сервіс) потрібен хостинг із
    // серверним рантаймом (наприклад, Vercel) і підключення відповідного
    // сервісу тут.
    await new Promise((resolve) => setTimeout(resolve, 700));
    console.info("[booking] new request:", data);

    setStatus("success");
    form.reset();
  }

  return (
    <section id="booking" className="px-6 py-28 md:px-10 md:py-40">
      <div className="mx-auto grid max-w-content grid-cols-1 gap-16 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Запис</p>
          <h2 className="mt-6 font-display text-4xl leading-[1.05] text-primary sm:text-5xl">
            <SplitText as="span" text="Забронюйте свій" className="block" scrollTrigger />
            <SplitText as="span" text="час краси" className="block" scrollTrigger delay={0.1} />
          </h2>
          <RevealOnScroll delay={0.2}>
            <p className="mt-6 max-w-sm font-sans text-sm leading-relaxed text-secondary">
              Заповніть форму — ми зв&apos;яжемось з вами протягом робочого дня,
              щоб підтвердити зручний час.
            </p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll delay={0.15}>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-7 sm:grid-cols-2">
            <input name="name" required placeholder="Ваше ім'я" className={inputClass} />
            <input name="phone" required placeholder="Номер телефону" className={inputClass} />
            <input name="instagram" placeholder="Instagram (необов'язково)" className={inputClass} />
            <select name="service" required defaultValue="" className={inputClass}>
              <option value="" disabled>
                Оберіть послугу
              </option>
              {services.map((s) => (
                <option key={s.id} value={s.title}>
                  {s.title}
                </option>
              ))}
            </select>
            <select name="master" defaultValue="" className={inputClass}>
              <option value="">Будь-який майстер</option>
              {team.map((m) => (
                <option key={m.id} value={m.name}>
                  {m.name}
                </option>
              ))}
            </select>
            <input name="date" type="date" required className={inputClass} />
            <input name="time" type="time" required className={inputClass} />
            <input name="comment" placeholder="Коментар" className={`${inputClass} sm:col-span-2`} />

            <div className="sm:col-span-2">
              <MagneticButton
                type="submit"
                className="w-full rounded-full bg-primary px-8 py-4 font-sans text-sm uppercase tracking-[0.12em] text-background hover:bg-primary/90 disabled:opacity-60 sm:w-auto"
              >
                {status === "submitting" ? "Надсилаємо…" : "Записатися онлайн"}
              </MagneticButton>

              <AnimatePresence mode="wait">
                {status === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 font-sans text-sm text-primary"
                  >
                    <CheckCircle2 className="h-5 w-5 text-gold" strokeWidth={1.5} />
                    Дякуємо! Ми зв&apos;яжемось з вами найближчим часом.
                  </motion.div>
                )}
                {status === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mt-5 flex items-center gap-2 font-sans text-sm text-red-700"
                  >
                    <AlertCircle className="h-5 w-5" strokeWidth={1.5} />
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </form>
        </RevealOnScroll>
      </div>
    </section>
  );
}
