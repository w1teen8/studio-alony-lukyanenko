import { settings } from "@/lib/content";

const columns = [
  {
    title: "Навігація",
    links: [
      { label: "Послуги", href: "#services" },
      { label: "Портфоліо", href: "#portfolio" },
      { label: "Про нас", href: "#about" },
      { label: "Команда", href: "#team" },
    ],
  },
  {
    title: "Інформація",
    links: [
      { label: "Відгуки", href: "#reviews" },
      { label: "FAQ", href: "#faq" },
      { label: "Ціни", href: "#pricing" },
      { label: "Контакти", href: "#contacts" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-cardBorder bg-background px-6 pb-10 pt-20 md:px-10">
      <div className="mx-auto max-w-content">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="font-display text-2xl tracking-[0.06em] text-primary">
              Alony <span className="text-gold">Lukyanenko</span>
            </p>
            <p className="mt-4 max-w-xs font-sans text-sm leading-relaxed text-secondary">
              Студія краси, де естетика, точність та професійний догляд
              створюють враження, що залишається надовго.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-secondary">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="font-sans text-sm text-primary/80 transition-colors hover:text-primary"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <p className="font-sans text-[12px] uppercase tracking-[0.16em] text-secondary">
              Контакти
            </p>
            <ul className="mt-5 space-y-3 font-sans text-sm text-primary/80">
              <li>{settings.contacts.address}</li>
              <li>
                <a href={settings.contacts.phoneHref} className="hover:text-primary">
                  {settings.contacts.phone}
                </a>
              </li>
              <li>
                <a href={settings.contacts.instagramHref} className="hover:text-primary">
                  {settings.contacts.instagram}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-cardBorder pt-8 font-sans text-xs text-secondary md:flex-row">
          <p>© {new Date().getFullYear()} Studio Alony Lukyanenko. Усі права захищені.</p>
          <p>Тарасівка, Україна</p>
        </div>
      </div>
    </footer>
  );
}
