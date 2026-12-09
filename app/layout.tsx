import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { BottomNav } from "@/components/layout/BottomNav";
import { Footer } from "@/components/layout/Footer";
import { Loader } from "@/components/layout/Loader";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { ThemeScript } from "@/components/layout/ThemeScript";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { company } from "@/data/company";
import {
  siteDefaultTitle,
  siteDescription,
  siteName,
  siteUrl,
} from "@/lib/site";
import "./globals.css";

const figtree = localFont({
  src: [
    { path: "./fonts/figtree-latin.woff2", weight: "300 900", style: "normal" },
    {
      path: "./fonts/figtree-latin-ext.woff2",
      weight: "300 900",
      style: "normal",
    },
  ],
  variable: "--font-figtree",
  display: "swap",
});

const vollkorn = localFont({
  src: [
    { path: "./fonts/vollkorn-latin.woff2", weight: "400 900", style: "normal" },
    {
      path: "./fonts/vollkorn-latin-ext.woff2",
      weight: "400 900",
      style: "normal",
    },
  ],
  variable: "--font-vollkorn",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F6F1E8" },
    { media: "(prefers-color-scheme: dark)", color: "#131915" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteDefaultTitle,
    template: "%s · Recanto Garden",
  },
  description: siteDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName,
    title: siteDefaultTitle,
    description: siteDescription,
    url: siteUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: siteDefaultTitle,
    description: siteDescription,
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "GardenStore",
  name: company.confirmed.name,
  url: siteUrl,
  foundingDate: company.confirmed.sinceYear,
  telephone: "+55-12-99106-1560",
  address: {
    "@type": "PostalAddress",
    streetAddress: company.confirmed.address.street,
    addressLocality: "Tremembé",
    addressRegion: "SP",
    postalCode: company.confirmed.address.postalCode,
    addressCountry: "BR",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "08:30",
      closes: "18:00",
    },
  ],
  sameAs: [
    company.confirmed.channels.instagram,
    company.confirmed.channels.facebook,
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      suppressHydrationWarning
      className={`${figtree.variable} ${vollkorn.variable} h-full`}
    >
      <head>
        <ThemeScript />
      </head>
      <body className="flex min-h-full flex-col bg-bg text-ink antialiased">
        <a href="#conteudo" className="skip-link">
          Pular para o conteúdo
        </a>
        <ScrollProgress />
        <Loader />
        <SiteHeader />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Footer />
        <BottomNav />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
