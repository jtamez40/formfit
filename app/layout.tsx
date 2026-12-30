import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { Geist, Geist_Mono } from "next/font/google";
import GoogleAnalytics from "./components/GoogleAnalytics";
import JsonLd from "./components/JsonLd";
import MetaPixel from "./components/MetaPixel";
import { siteJsonLd } from "@/lib/structured-data";
import { PRODUCT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { SITE_TEMPLATE, getThemeCssVars } from "@/lib/template";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TEMPLATE.brand.titleDefault,
    template: SITE_TEMPLATE.brand.titleTemplate,
  },
  description: PRODUCT_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: SITE_TEMPLATE.brand.titleDefault,
    description: PRODUCT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: SITE_TEMPLATE.brand.ogImage,
        width: 2048,
        height: 2048,
        alt: SITE_TEMPLATE.brand.ogImageAlt,
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TEMPLATE.brand.titleDefault,
    description: PRODUCT_DESCRIPTION,
    images: [SITE_TEMPLATE.brand.ogImage],
  },
  icons: {
    icon: SITE_TEMPLATE.brand.favicon,
    shortcut: SITE_TEMPLATE.brand.favicon,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" style={getThemeCssVars() as CSSProperties}>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <JsonLd data={siteJsonLd()} />
        <GoogleAnalytics />
        <MetaPixel />
        {children}
      </body>
    </html>
  );
}
