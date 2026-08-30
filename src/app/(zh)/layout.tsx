import type { Metadata } from "next";

import { CloudflareAnalytics } from "@/components/CloudflareAnalytics";
import { StructuredData } from "@/components/StructuredData";
import { siteZh } from "@/content/site.zh";
import { buildMetadata } from "@/lib/metadata";

import "../globals.css";

export const metadata: Metadata = buildMetadata(siteZh);

export default function ChineseRootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" className="theme-dark">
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
        <StructuredData content={siteZh} />
      </head>
      <body>
        {children}
        <CloudflareAnalytics />
      </body>
    </html>
  );
}
