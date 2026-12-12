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
    <html lang="zh-CN">
      <head>
        <StructuredData content={siteZh} />
      </head>
      <body>
        {children}
        <CloudflareAnalytics />
      </body>
    </html>
  );
}
