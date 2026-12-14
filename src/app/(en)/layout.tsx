import { ThemeScript } from "@/components/ThemeScript";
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
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeScript />
        <StructuredData content={siteEn} />
      </head>
      <body>
        {children}
        <CloudflareAnalytics />
      </body>
    </html>
  );
}
