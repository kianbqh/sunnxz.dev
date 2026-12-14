import { ClassicPage } from "@/components/ClassicPage";
import { siteEn } from "@/content/site.en";

export const metadata = { robots: { index: false, follow: true } };

export default function EnglishHomePage() {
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
      <ClassicPage content={siteEn} />
    </>
  );
}
