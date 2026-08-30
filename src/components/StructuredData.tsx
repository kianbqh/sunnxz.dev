import type { SiteContent } from "@/content/types";
import { buildStructuredData } from "@/lib/metadata";

export function StructuredData({ content }: { content: SiteContent }) {
  const json = JSON.stringify(buildStructuredData(content)).replaceAll(
    "<",
    "\\u003c",
  );

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
