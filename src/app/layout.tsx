import type { Metadata, Viewport } from "next";
import { Hanken_Grotesk, Instrument_Serif } from "next/font/google";

import { MobileBottomBar } from "@/components/layout/mobile-bottom-bar";
import { SiteFooter } from "@/components/layout/site-footer";
import { MotionProvider } from "@/components/motion/motion-provider";
import { siteConfig } from "@/config/site";
import "./globals.css";

// Free stand-ins for the template's PP Mori (sans) and PP Editorial New
// Italic (serif), which are commercial Pangram Pangram fonts.
const sans = Hanken_Grotesk({
  variable: "--font-sans",
  subsets: ["latin", "latin-ext"],
});

const serif = Instrument_Serif({
  variable: "--font-serif",
  subsets: ["latin", "latin-ext"],
  weight: "400",
  style: "italic",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.name,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  openGraph: {
    type: "website",
    siteName: siteConfig.name,
    locale: "en_IN",
  },
};

// viewport-fit=cover exposes the safe-area insets used for notch and gesture-bar padding.
export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

// The header lives in each page, because the home page overlays it on the hero.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-IN"
      className={`${sans.variable} ${serif.variable} h-full antialiased`}
    >
      {/* Bottom padding keeps the mobile quick-links bar clear of the footer. */}
      <body className="flex min-h-full w-full flex-col max-lg:pb-[calc(4rem+env(safe-area-inset-bottom))]">
        <MotionProvider>
          <main className="w-full max-w-full flex-1">{children}</main>
          <SiteFooter />
          <MobileBottomBar />
        </MotionProvider>
      </body>
    </html>
  );
}
