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

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Studio Alony Lukyanenko — beauty studio у Тарасівці",
    template: "%s — Studio Alony Lukyanenko",
  },
  description:
    "Studio Alony Lukyanenko — сучасна студія краси в Тарасівці: стрижки, фарбування, манікюр, педикюр, брови, вії, макіяж та комплексний догляд. Естетика, точність, професійний сервіс.",
  keywords: [
    "beauty studio",
    "hair salon",
    "manicure",
    "pedicure",
    "beauty services",
    "Tarasivka",
    "студія краси Тарасівка",
    "манікюр Тарасівка",
    "перукарня Тарасівка",
  ],
  openGraph: {
    type: "website",
    locale: "uk_UA",
    url: siteUrl,
    siteName: "Studio Alony Lukyanenko",
    title: "Studio Alony Lukyanenko — beauty studio у Тарасівці",
    description:
      "Сучасна студія краси, де естетика, точність і професійний догляд створюють враження, що залишається надовго.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Studio Alony Lukyanenko",
    description:
      "Сучасна студія краси в Тарасівці: волосся, нігті, брови, вії, макіяж, догляд.",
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
    image: `${siteUrl}/og-image.jpg`,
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
