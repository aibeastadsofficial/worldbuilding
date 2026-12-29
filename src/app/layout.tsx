import type { Metadata, Viewport } from "next";
import { SITE_CONFIG } from "@/config/contact";
import "./globals.css";

const baseTitle = "WORLDBUILDING — Websites, Apps, Software, SEO & Digital Marketing";
const baseDesc =
  "WORLDBUILDING helps business owners attract customers, turn interest into enquiries and run daily operations with one team. From the first click to the daily clock-in.";

export const metadata: Metadata = {
  ...(SITE_CONFIG.siteUrl ? { metadataBase: new URL(SITE_CONFIG.siteUrl) } : {}),
  title: {
    default: baseTitle,
    template: "%s | WORLDBUILDING",
  },
  description: baseDesc,
  ...(SITE_CONFIG.siteUrl ? { alternates: { canonical: "/" } } : {}),
  openGraph: {
    title: baseTitle,
    description: baseDesc,
    type: "website",
    siteName: "WORLDBUILDING",
  },
  icons: {
    icon: "/brand/W_Mark_Blue.svg",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#123FFF",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "WORLDBUILDING",
    description: baseDesc,
    ...(SITE_CONFIG.siteUrl ? { url: SITE_CONFIG.siteUrl } : {}),
    serviceType: [
      "Software Development",
      "App Development",
      "Website Development",
      "SEO",
      "Digital Marketing",
    ],
  };

  return (
    <html lang="en-IN">
      <head>
        <link
          rel="preload"
          href="/fonts/space-grotesk-latin-700-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/dm-sans-latin-400-normal.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
