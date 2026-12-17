import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  Allura,
  Great_Vibes,
  Cinzel,
  Plus_Jakarta_Sans,
  Tiro_Devanagari_Sanskrit,
} from "next/font/google";
import "./globals.css";
import { weddingData } from "@/src/data/weddingData";

/** Body copy, poetry & quiet details: elegant upright/italic serif. */
const cormorant = Cormorant_Garamond({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

/** Couple names: elegant script with clearly legible capitals (highest importance). */
const allura = Allura({
  variable: "--font-script",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

/** Secondary flourishes (monogram, small cursive accents). */
const greatVibes = Great_Vibes({
  variable: "--font-flourish",
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

/** Section & ceremony titles: straight, carved, regal capitals. */
const cinzel = Cinzel({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Tiny labels, times & UI: clean, tracked sans. */
const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

/** Sanskrit / Devanagari invocations. */
const tiroDevanagari = Tiro_Devanagari_Sanskrit({
  variable: "--font-deva",
  subsets: ["devanagari", "latin"],
  weight: ["400"],
  display: "swap",
});

const { bride, groom, mainDate } = weddingData;
// Bride-side invitation: the bride is always named first.
const COUPLE = `${bride.name} & ${groom.name}`;
const TITLE = `${COUPLE} · Shubh Vivah`;
const DESCRIPTION = `With the blessings of ${bride.parentsLines.join(" ")}, join us to celebrate the wedding of ${bride.fullName} & ${groom.fullName} on ${mainDate.dayOfWeek}, ${mainDate.fullDate}.`;
const SHARE_IMAGE = {
  url: "/images/bride-palace.jpg",
  width: 1600,
  height: 900,
  alt: `Watercolour pink palace with marigold garlands: the wedding invitation of ${COUPLE}`,
};

export const metadata: Metadata = {
  // Absolute base for share-image URLs. Set NEXT_PUBLIC_SITE_URL to the live domain when deploying.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${TITLE} | ${mainDate.fullDate}`,
  description: DESCRIPTION,
  applicationName: TITLE,
  keywords: [bride.fullName, groom.fullName, "wedding invitation", "Shubh Vivah", "Gujarati wedding", mainDate.fullDate],
  authors: [{ name: "The Gandhi family" }],
  // A personal invitation: keep it out of search engines (link sharing still works).
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  formatDetection: { telephone: false, email: false, address: false },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: TITLE,
    title: `You're invited · ${TITLE}`,
    description: DESCRIPTION,
    images: [SHARE_IMAGE],
  },
  twitter: {
    card: "summary_large_image",
    title: `You're invited · ${TITLE}`,
    description: DESCRIPTION,
    images: [SHARE_IMAGE.url],
  },
  appleWebApp: { capable: true, title: COUPLE, statusBarStyle: "default" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#FDF2F0",
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${allura.variable} ${greatVibes.variable} ${cinzel.variable} ${plusJakarta.variable} ${tiroDevanagari.variable} h-full overflow-hidden overscroll-none antialiased`}
    >
      <body className="h-full overflow-hidden overscroll-none bg-[#FDF5F3] text-[#43202F] font-sans selection:bg-[#F08A24]/25 selection:text-[#7A1F4B]">
        {children}
      </body>
    </html>
  );
}
