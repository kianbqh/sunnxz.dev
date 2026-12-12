import { PortfolioPage } from "@/components/PortfolioPage";
import { siteZh } from "@/content/site.zh";

export const metadata = { robots: { index: false, follow: true } };

export default function ChineseHomePage() {
  return (
    <>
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
      <PortfolioPage content={siteZh} />
    </>
  );
}
