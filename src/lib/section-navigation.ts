import { sectionIds, type SectionId } from "@/content/types";

/** Resolve the section being read at the moment of navigation, not an old URL hash. */
export function currentSection(): SectionId | null {
  const root = document.documentElement;
  const viewportHeight = window.innerHeight;
  const sections = sectionIds.flatMap((id) => {
    const element = document.getElementById(id);
    return element ? [{ id, top: element.getBoundingClientRect().top }] : [];
  });

  if (window.scrollY <= 2 || sections.length === 0) {
    return null;
  }

  // The last section can be too short to reach the usual reading line.
  if (window.scrollY + viewportHeight >= root.scrollHeight - 3) {
    return sections.find(({ id }) => id === "contact")?.id ?? null;
  }

  const headerBottom =
    document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 72;
  const readingLine = headerBottom + (viewportHeight - headerBottom) * 0.25;

  return sections.reduce<SectionId | null>(
    (current, section) => (section.top <= readingLine ? section.id : current),
    null,
  );
}

/** Move keyboard reading to an anchor destination without changing native scrolling. */
export function focusSection(id: string) {
  const target = document.getElementById(id);

  if (!target) {
    return;
  }

  const temporaryTabIndex = !target.hasAttribute("tabindex");

  if (temporaryTabIndex) {
    target.setAttribute("tabindex", "-1");
    target.addEventListener("blur", () => target.removeAttribute("tabindex"), {
      once: true,
    });
  }

  target.focus({ preventScroll: true });
}
