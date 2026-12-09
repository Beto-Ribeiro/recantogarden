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

const clashDisplay = localFont({
  src: "./fonts/clash-display-variable.woff2",
  weight: "200 700",
  style: "normal",
  variable: "--font-clash",
  display: "swap",
});

const inter = localFont({
  src: [
    { path: "./fonts/inter-latin.woff2", weight: "300 700", style: "normal" },
    {
      path: "./fonts/inter-latin-ext.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = localFont({
  src: [
    {
      path: "./fonts/jetbrains-mono-latin.woff2",
      weight: "400 600",
      style: "normal",
    },
    {
      path: "./fonts/jetbrains-mono-latin-ext.woff2",
      weight: "400 600",
      style: "normal",
    },
  ],
  variable: "--font-jbmono",
  display: "swap",
});

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#F5F4F0" },
    { media: "(prefers-color-scheme: dark)", color: "#0C0E0C" },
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
      className={`${clashDisplay.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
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
