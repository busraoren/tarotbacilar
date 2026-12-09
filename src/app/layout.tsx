import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Cinzel } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BottomTabs from "@/components/BottomTabs";
import EgyptDefs from "@/components/egypt/EgyptDefs";
import { SITE } from "@/lib/site";
import { DEFAULT_OG_IMAGE } from "@/lib/seo";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin", "latin-ext"],
  weight: ["500", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "Ücretsiz Online Tarot Falı, Melek Kartları ve Katina Falı | Tarotbacılar",
    template: `%s | ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  openGraph: {
    siteName: SITE.name,
    locale: SITE.locale,
    type: "website",
    images: [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: SITE.tagline }],
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0d0805",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="tr" className={`${cormorant.variable} ${cinzel.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col pb-[72px] font-serif text-lg md:pb-0">
        <a
          href="#icerik"
          className="absolute left-2 top-2 z-50 -translate-y-16 bg-gold-400 px-4 py-3 font-display text-sm text-parchment-50 focus:translate-y-0"
        >
          İçeriğe geç
        </a>
        <EgyptDefs />
        <Header />
        {children}
        <Footer />
        <BottomTabs />
      </body>
    </html>
  );
}
