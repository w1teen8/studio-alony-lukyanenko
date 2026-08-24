import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import { Loader } from "@/components/layout/Loader";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { SmoothScrollProvider } from "@/components/layout/SmoothScrollProvider";
import { ScrollProgress } from "@/components/layout/ScrollProgress";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { settings } from "@/lib/content";

const playfair = Playfair_Display({
  subsets: ["latin", "cyrillic"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const inter = Inter({
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const siteUrl = "https://w1teen8.github.io/studio-alony-lukyanenko";
// No photo assets ship with the site (brand art panels are rendered in
// CSS instead) — reuse the favicon mark as the OG/JSON-LD image so this
// doesn't point at a non-existent file.
const ogImage = `${siteUrl}/icon.svg`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Alona Lukyanenko Beauty Studio — брови, вії, лазерна епіляція у Києві",
    template: "%s — Alona Lukyanenko Beauty Studio",
  },
  description:
    "Alona Lukyanenko Beauty Studio — студія краси в Києві: корекція та фарбування брів, нарощування вій, лазерна епіляція та професійний догляд за обличчям. Естетика, точність, преміальний сервіс.",
  keywords: [
    "beauty studio",
    "brow studio",
    "eyelash extensions",
    "laser hair removal",
    "beauty studio Kyiv",
    "студія краси Київ",
    "брови Київ",
    "нарощування вій Київ",
    "лазерна епіляція Київ",
    "догляд за обличчям",
  ],
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: siteUrl,
    siteName: "Alona Lukyanenko Beauty Studio",
    title: "Alona Lukyanenko Beauty Studio — краса, що відчувається легкою",
    description:
      "Студія краси в Києві: брови, вії, лазерна епіляція та догляд за обличчям. Індивідуальний підхід і преміальні матеріали.",
    images: [{ url: ogImage, width: 64, height: 64, alt: settings.brand.name }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Alona Lukyanenko Beauty Studio",
    description: "Студія краси в Києві: брови, вії, лазерна епіляція, догляд за обличчям.",
    images: [ogImage],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BeautySalon",
    name: settings.brand.name,
    image: ogImage,
    telephone: settings.contacts.phone,
    email: settings.contacts.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.contacts.address,
      addressCountry: "UA",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: settings.contacts.coordinates.lat,
      longitude: settings.contacts.coordinates.lng,
    },
    url: siteUrl,
    priceRange: "$$",
    openingHoursSpecification: settings.workingHours.map((wh) => ({
      "@type": "OpeningHoursSpecification",
      dayOfWeek: wh.days,
      description: wh.hours,
    })),
    sameAs: [settings.contacts.instagramHref],
  };

  return (
    <html lang="uk" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-sans font-feature-editorial antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Loader />
        <CustomCursor />
        <ScrollProgress />
        <SmoothScrollProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
