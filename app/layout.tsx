import type { Metadata, Viewport } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { FloatingWhatsApp } from "@/components/layout/FloatingWhatsApp";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { aboutParagraphs, site } from "@/lib/site";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_URL
    ? `https://${process.env.VERCEL_URL}`
    : "http://localhost:3000");

const pageTitle = "ONE'MORE REP FITNESS GYM UNISEX | Unisex Gym in Lakhimpur";
const pageDescription = `${site.tagline} ONE'MORE REP FITNESS GYM UNISEX is a unisex fitness center on Kheri Club Road, behind Company Garden, near Police Line, Lakhimpur, Uttar Pradesh 262701, India.`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: pageTitle,
    template: "%s | ONE'MORE REP",
  },
  description: pageDescription,
  applicationName: site.fullName,
  authors: [{ name: site.fullName }],
  creator: site.fullName,
  publisher: site.fullName,
  alternates: { canonical: "/" },
  category: "fitness",
  keywords: [
    "ONE'MORE REP FITNESS GYM UNISEX",
    "ONE'MORE REP gym Lakhimpur",
    "unisex gym Lakhimpur",
    "gym in Lakhimpur Uttar Pradesh",
    "Kheri Club Road gym",
    "gym near Company Garden Lakhimpur",
    "gym near Police Line Lakhimpur",
    "strength training Lakhimpur",
    "cardio training Lakhimpur",
    "unisex fitness center Lakhimpur",
  ],
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: site.fullName,
    title: pageTitle,
    description: pageDescription,
    images: [
      {
        url: "/images/hero-omr.jpg",
        width: 2000,
        height: 1328,
        alt: "Sample photograph supplied for ONE'MORE REP FITNESS GYM UNISEX.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/images/hero-omr.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#050605",
  colorScheme: "dark",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HealthClub",
  name: site.fullName,
  description: aboutParagraphs[0],
  url: siteUrl,
  image: `${siteUrl}/images/hero-omr.jpg`,
  telephone: "+917783944135",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Kheri Club Rd, behind Company Garden, Police Line",
    addressLocality: "Lakhimpur",
    addressRegion: "Uttar Pradesh",
    postalCode: "262701",
    addressCountry: "IN",
  },
  hasMap: site.mapsDirectionsUrl,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${anton.variable} ${inter.variable}`}
    >
      <body className="font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:bg-lime focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink"
        >
          Skip to main content
        </a>
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
        <FloatingWhatsApp />
        <ScrollReveal />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
