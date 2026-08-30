import type { Metadata } from "next";

import { CloudflareAnalytics } from "@/components/CloudflareAnalytics";
import { StructuredData } from "@/components/StructuredData";
import { siteEn } from "@/content/site.en";
import { buildMetadata } from "@/lib/metadata";

import "../globals.css";

export const metadata: Metadata = buildMetadata(siteEn);

export default function EnglishRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="theme-dark">
      <head>
        <link
          rel="preload"
          as="image"
          href="/images/hero-system-mobile.webp"
          media="(max-width: 767px)"
          fetchPriority="high"
        />
        <link
          rel="preload"
          as="image"
          href="/images/hero-system-desktop.webp"
          media="(min-width: 768px)"
          fetchPriority="high"
        />
        <StructuredData content={siteEn} />
      </head>
      <body>
        {children}
        <CloudflareAnalytics />
      </body>
    </html>
  );
}
