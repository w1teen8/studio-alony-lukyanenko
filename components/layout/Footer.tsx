import { Instagram, Facebook, Send } from "lucide-react";
import { settings } from "@/lib/content";
import { withBasePath } from "@/lib/basePath";

const navLinks = [
  { label: "Послуги", href: "#services" },
  { label: "Прайс", href: "#services" },
  { label: "Портфоліо", href: "#portfolio" },
  { label: "Відгуки", href: "#testimonials" },
  { label: "Контакти", href: "#booking" },
];

const serviceLinks = [
  { label: "Брови", href: "#services" },
  { label: "Вії", href: "#services" },
  { label: "Лазерна епіляція", href: "#services" },
  { label: "Догляд за обличчям", href: "#services" },
];

const socials = [
  { icon: Instagram, label: "Instagram", href: settings.contacts.instagramHref },
  { icon: Facebook, label: "Facebook", href: "https://facebook.com/" },
  { icon: Send, label: "Telegram", href: "https://t.me/" },
];

export function Footer() {
  return (
    <footer className="bg-black px-6 pb-10 pt-20 text-cream md:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 md:grid-cols-[1.3fr_0.9fr_0.9fr_1fr]">
          <div>
            <p className="font-display text-2xl tracking-[0.06em] text-cream">
              ALONA LUKYANENKO
            </p>
            <p className="mt-1 font-sans text-[11px] uppercase tracking-[0.28em] text-gold">
              Beauty Studio
            </p>
            <p className="mt-5 max-w-xs font-sans text-sm leading-relaxed text-cream/55">
              Б&apos;юті-послуги для вашої впевненості та бездоганного результату.
            </p>
            <div className="mt-7 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={social.label}
                  data-cursor="magnetic"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-cream/15 text-cream/70 transition-colors duration-300 hover:border-gold hover:text-gold"
                >
                  <social.icon className="h-4 w-4" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-cream/45">
              Навігація
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-cream/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-cream/45">
              Послуги
            </p>
            <ul className="mt-5 space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="font-sans text-sm text-cream/75 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-cream/45">
              Контакти
            </p>
            <ul className="mt-5 space-y-3 font-sans text-sm text-cream/75">
              <li>
                <a href={settings.contacts.phoneHref} className="hover:text-gold">
                  {settings.contacts.phone}
                </a>
              </li>
              <li>
                <a href={settings.contacts.instagramHref} className="hover:text-gold">
                  {settings.contacts.instagram}
                </a>
              </li>
              <li>{settings.contacts.address}</li>
            </ul>
            <a
              href={settings.contacts.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-4 block overflow-hidden rounded-luxury-sm border border-cream/15 opacity-80 grayscale transition-opacity duration-500 hover:opacity-100 hover:grayscale-0"
              aria-label="Відкрити карту"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath("/images/map.jpg")}
                alt="Карта — розташування студії на вул. Хрещатик, 25"
                className="h-20 w-full object-cover"
                loading="lazy"
              />
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cream/10 pt-8 font-sans text-xs text-cream/45 md:flex-row">
          <p>© {new Date().getFullYear()} Alona Lukyanenko Beauty Studio. Усі права захищені.</p>
          <p className="cursor-default">Політика конфіденційності</p>
        </div>
      </div>
    </footer>
  );
}
