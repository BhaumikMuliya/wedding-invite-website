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
// Groom-side invitation: the groom is always named first.
const COUPLE = `${groom.name} & ${bride.name}`;
const TITLE = `${COUPLE} · Shubh Vivah`;
const DESCRIPTION = `With the blessings of ${groom.parentsLines.join(" ")}, join us to celebrate the wedding of ${groom.fullName} & ${bride.fullName} on ${mainDate.dayOfWeek}, ${mainDate.fullDate}.`;
const SHARE_IMAGE = {
  url: "/images/gujarati-palace.jpg",
  width: 1600,
  height: 900,
  alt: `Watercolour Gujarati haveli: the wedding invitation of ${COUPLE}`,
};

export const metadata: Metadata = {
  // Absolute base for share-image URLs. Set NEXT_PUBLIC_SITE_URL to the live domain when deploying.
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: `${TITLE} | ${mainDate.fullDate}`,
  description: DESCRIPTION,
  applicationName: TITLE,
  keywords: [groom.fullName, bride.fullName, "wedding invitation", "Shubh Vivah", "Gujarati wedding", mainDate.fullDate],
  authors: [{ name: "The Patel family" }],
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
  themeColor: "#FAF7EE",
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
      <body className="h-full overflow-hidden overscroll-none bg-[#FAF8F2] text-[#2B3A2E] font-sans selection:bg-[#E8A317]/25 selection:text-[#2D5037]">
        {children}
      </body>
    </html>
  );
}
