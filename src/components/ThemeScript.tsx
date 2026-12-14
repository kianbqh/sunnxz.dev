import { sectionIds } from "@/content/types";

// Apply the saved palette before the first paint, including on static exports.
// The image is a CSS background so the unused time of day is never requested.
const script = `
  (function () {
    // A visitor can follow a switch link before React has attached its
    // handlers. Keep the incoming section until LanguageSwitch takes over.
    document.addEventListener("click", function firstSwitch(event) {
      if (document.documentElement.hasAttribute("data-motion")) {
        document.removeEventListener("click", firstSwitch, true);
        return;
      }
      var link = event.target.closest("a.language-switch, a.edition-switch");
      if (link && ${JSON.stringify(sectionIds)}.includes(location.hash.slice(1))) {
        link.hash = location.hash;
      }
    }, true);

    if (location.pathname.endsWith("/classic/") || location.pathname.endsWith("/classic")) {
      document.documentElement.dataset.theme = "night";
      return;
    }
    var night = false;
    try { night = localStorage.getItem('kian-theme') === 'night'; } catch {}
    var theme = night ? 'night' : 'day';
    document.documentElement.dataset.theme = theme;
    var link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.fetchPriority = 'high';
    link.href = '/images/coast-' + theme + (matchMedia('(max-width: 767px)').matches ? '-mobile' : '') + '.webp';
    document.head.appendChild(link);
  })();
`;

export function ThemeScript() {
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
