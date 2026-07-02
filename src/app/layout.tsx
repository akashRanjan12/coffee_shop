import { CustomCursor } from "@/components/widgets/CustomCursor";
import { LiveCoffeeCounter } from "@/components/widgets/LiveCoffeeCounter";

import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import type { Metadata } from "next";
import { Cormorant_Garamond, Inter, Playfair_Display } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Brew & Story | Premium Coffee Shop",
  description:
    "Where every cup tells a story. Artisan coffee crafted with passion, served with love in Portland, Oregon.",
  keywords: ["coffee shop", "artisan coffee", "latte", "espresso", "Portland coffee"],
  openGraph: {
    title: "Brew & Story | Premium Coffee Shop",
    description: "Where every cup tells a story.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Brew & Story | Premium Coffee Shop",
    description: "Where every cup tells a story.",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CoffeeShop",
  name: "Brew & Story",
  description: "Premium artisan coffee shop in Portland, Oregon",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Artisan Lane",
    addressLocality: "Portland",
    addressRegion: "OR",
    postalCode: "97201",
    addressCountry: "US",
  },
  telephone: "+1-503-555-BREW",
  openingHours: ["Mo-Fr 06:00-21:00", "Sa-Su 07:00-22:00"],
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "1000",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${playfair.variable} ${inter.variable} ${cormorant.variable} font-body antialiased`}
      >
        <ThemeProvider>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-soft focus:bg-latte focus:px-4 focus:py-2 focus:text-espresso"
          >
            Skip to content
          </a>
          <Navigation />
          <main id="main">{children}</main>
          <Footer />
          <LiveCoffeeCounter />
          
          <CustomCursor />
          <Toaster position="bottom-right" richColors />
        </ThemeProvider>
      </body>
    </html>
  );
}
