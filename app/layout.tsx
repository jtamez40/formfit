import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import GoogleAnalytics from "./components/GoogleAnalytics";
import JsonLd from "./components/JsonLd";
import MetaPixel from "./components/MetaPixel";
import { siteJsonLd } from "@/lib/structured-data";
import { PRODUCT_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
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
    default: "Satin Chef | Satin-Lined Cooking Caps",
    template: "%s | Satin Chef",
  },
  description: PRODUCT_DESCRIPTION,
  applicationName: SITE_NAME,
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Satin Chef | Satin-Lined Cooking Caps",
    description: PRODUCT_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    images: [
      {
        url: "/products/satinLined.jpeg",
        width: 2048,
        height: 2048,
        alt: "Satin Chef Satin-Lined Cooking Cap",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Satin Chef | Satin-Lined Cooking Caps",
    description: PRODUCT_DESCRIPTION,
    images: ["/products/satinLined.jpeg"],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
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
