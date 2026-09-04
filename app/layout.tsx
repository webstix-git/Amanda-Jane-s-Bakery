import type { Metadata } from "next";
import { Jost, Karla } from "next/font/google";
import type { ReactNode } from "react";
import { BackToTop } from "@/components/layout/BackToTop";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { JsonLd } from "@/components/shared/JsonLd";
import { siteGraph } from "@/lib/schema";
import { canonicalUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-jost",
  weight: ["300", "400", "500", "600"],
});

const karla = Karla({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-karla",
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Amanda Jane's Bakery | Custom Sugar Cookies & Cakes in St. Joseph, MI",
    template: "%s | Amanda Jane's Bakery",
  },
  description:
    "Appointment-only bakery in St. Joseph, Michigan specializing in hand-decorated sugar cookies and custom cakes. Serving Berrien County weddings, celebrations, and corporate orders.",
  keywords: [
    "Amanda Jane's Bakery",
    "sugar cookies St Joseph MI",
    "custom cakes Berrien County",
    "wedding cookies Michigan",
    "custom bakery St Joseph",
  ],
  alternates: {
    canonical: canonicalUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: canonicalUrl("/"),
    siteName: site.name,
    title: "Amanda Jane's Bakery | St. Joseph, Michigan",
    description:
      "Hand-decorated sugar cookies and custom cakes made in small batches in St. Joseph, Michigan. By appointment, serving Berrien County.",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/images/logo-alpha.png", type: "image/png" }],
    apple: [{ url: "/images/logo-alpha.png", type: "image/png" }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${jost.variable} ${karla.variable}`}>
      <head>
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-YX2WGSXL2N"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'G-YX2WGSXL2N');
            `,
          }}
        />
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
        <JsonLd data={siteGraph()} />
      </body>
    </html>
  );
}
