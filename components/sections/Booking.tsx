"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, AlertCircle, Phone, Instagram, MapPin, Clock, Sofa } from "lucide-react";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { RevealOnScroll } from "@/components/ui/RevealOnScroll";
import { SplitText } from "@/components/ui/SplitText";
import { services, settings } from "@/lib/content";

type Status = "idle" | "submitting" | "success" | "error";

const inputClass =
  "w-full border-b border-cream/25 bg-transparent py-3 font-sans text-sm text-cream placeholder:text-cream/40 outline-none transition-colors focus:border-gold [&>option]:text-ink";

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
    // серверним рантаймом і підключення відповідного сервісу тут.
    await new Promise((resolve) => setTimeout(resolve, 700));
    console.info("[booking] new request:", data);

    setStatus("success");
    form.reset();
  }

  return (
    <section id="booking" className="bg-dark">
      <div className="grid grid-cols-1 lg:grid-cols-2">
        {/* left: form panel */}
        <div className="px-6 py-24 md:px-10 lg:py-32 lg:px-16">
          <div className="mx-auto max-w-lg">
            <p className="font-sans text-xs uppercase tracking-[0.3em] text-gold">Записатися</p>
            <h2 className="mt-6 font-display text-4xl leading-[1.05] text-cream sm:text-5xl">
              <SplitText as="span" text="Запис на" className="block" scrollTrigger />
              <SplitText as="span" text="процедуру" className="block" scrollTrigger delay={0.1} />
            </h2>

            <RevealOnScroll delay={0.2}>
              <form onSubmit={handleSubmit} className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2">
                <input name="name" required placeholder="Ваше ім'я" className={inputClass} />
                <input name="phone" required placeholder="Телефон" className={inputClass} />
                <select name="service" required defaultValue="" className={inputClass}>
                  <option value="" disabled>
                    Послуга
                  </option>
                  {services.map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
                </select>
                <input name="date" type="date" required aria-label="Дата" className={inputClass} />
                <input name="time" type="time" required aria-label="Час" className={inputClass} />
                <input name="comment" placeholder="Коментар" className={inputClass} />

                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    data-cursor="magnetic"
                    className="w-full rounded-full bg-gold px-8 py-4 text-center font-sans text-sm uppercase tracking-[0.12em] text-dark transition-colors hover:bg-gold/90 disabled:opacity-60 sm:w-auto"
                  >
                    {status === "submitting" ? "Надсилаємо…" : "Записатися онлайн →"}
                  </button>

                  <AnimatePresence mode="wait">
                    {status === "success" && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-5 flex items-center gap-2 font-sans text-sm text-cream"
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
                        className="mt-5 flex items-center gap-2 font-sans text-sm text-red-300"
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
        </div>

        {/* right: image + contacts */}
        <div className="relative min-h-[420px] lg:min-h-full">
          <ImagePlaceholder
            aspect="fill"
            label="Кабінет для процедур"
            alt="Кабінет для процедур у студії Alona Lukyanenko"
            className="h-full w-full rounded-none border-none"
            icon={Sofa}
            iconSize="lg"
            sizes="(max-width: 1024px) 100vw, 50vw"
          />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-dark via-dark/85 to-transparent p-6 pt-20 md:p-10 md:pt-28">
            <p className="font-sans text-xs uppercase tracking-[0.24em] text-gold">Контакти</p>
            <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <a
                href={settings.contacts.phoneHref}
                className="flex items-center gap-3 font-sans text-sm text-cream transition-colors hover:text-gold"
              >
                <Phone className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                {settings.contacts.phone}
              </a>
              <a
                href={settings.contacts.instagramHref}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-sans text-sm text-cream transition-colors hover:text-gold"
              >
                <Instagram className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                {settings.contacts.instagram}
              </a>
              <a
                href={settings.contacts.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 font-sans text-sm text-cream transition-colors hover:text-gold"
              >
                <MapPin className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                {settings.contacts.address}
              </a>
              <p className="flex items-center gap-3 font-sans text-sm text-cream/80">
                <Clock className="h-4 w-4 shrink-0 text-gold" strokeWidth={1.5} />
                {settings.workingHours[0]?.days} {settings.workingHours[0]?.hours}
              </p>
            </div>
            <a
              href={settings.contacts.instagramHref}
              target="_blank"
              rel="noreferrer"
              data-cursor="magnetic"
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-gold/60 px-6 py-3 font-sans text-[13px] uppercase tracking-[0.12em] text-cream transition-colors hover:border-gold hover:bg-gold/10"
            >
              Написати в Instagram
              <span aria-hidden>→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
