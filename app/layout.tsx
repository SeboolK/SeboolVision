import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { siteConfig } from "@/lib/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Sebool Vision | Strony internetowe, aplikacje webowe i projekty IT",
    template: "%s | Sebool Vision",
  },
  description: siteConfig.description,
  applicationName: siteConfig.brandName,
  authors: [{ name: "Sebool Vision", url: siteConfig.siteUrl }],
  creator: "Sebool Vision",
  publisher: "Sebool Vision",
  category: "Web development",
  keywords: [
    "Sebool Vision",
    "tworzenie stron internetowych",
    "strony internetowe Polska",
    "freelancer strony internetowe",
    "projektowanie stron www",
    "nowoczesne strony internetowe",
    "landing page",
    "sklepy internetowe",
    "aplikacje webowe",
    "projekty IT",
    "Next.js developer",
    "TypeScript developer",
    "Tailwind CSS",
    "web design",
    "UI UX",
    "modernizacja strony internetowej",
    "strona dla firmy",
    "strona dla freelancera",
    "strona premium",
    "responsywne strony internetowe",
    "SEO strony internetowe",
  ],
  alternates: {
    canonical: "/",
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
  icons: {
    icon: [
      { url: "/logo_SV.png", type: "image/png" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: [{ url: "/apple-icon.png", type: "image/png" }],
    shortcut: ["/logo_SV.png"],
  },
  openGraph: {
    type: "website",
    locale: "pl_PL",
    url: siteConfig.siteUrl,
    siteName: siteConfig.brandName,
    title: "Sebool Vision | Strony internetowe, aplikacje webowe i projekty IT",
    description: siteConfig.description,
    images: [
      {
        url: "/logo_SV.png",
        width: 1254,
        height: 1254,
        alt: "Logo Sebool Vision",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sebool Vision | Strony internetowe i aplikacje webowe",
    description: siteConfig.description,
    images: ["/logo_SV.png"],
  },
  manifest: "/manifest.webmanifest",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.brandName,
  url: siteConfig.siteUrl,
  logo: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
  image: `${siteConfig.siteUrl}${siteConfig.logoPath}`,
  email: siteConfig.email,
  telephone: siteConfig.phone,
  areaServed: "Polska",
  availableLanguage: ["pl-PL"],
  description: siteConfig.description,
  sameAs: [],
  serviceType: [
    "Tworzenie stron internetowych",
    "Projektowanie landing page",
    "Aplikacje webowe",
    "Sklepy internetowe",
    "Modernizacja stron internetowych",
    "Projekty IT",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Oferta Sebool Vision",
    itemListElement: [
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Strona wizytowka" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Landing page" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Sklep internetowy" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Aplikacja webowa" } },
      { "@type": "Offer", itemOffered: { "@type": "Service", name: "Modernizacja strony" } },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body className={`${inter.variable} ${spaceGrotesk.variable} bg-radial-grid antialiased`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
