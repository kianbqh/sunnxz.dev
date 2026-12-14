"use client";

import { GlobeSimpleIcon } from "@phosphor-icons/react";
import { useEffect, useRef, type SyntheticEvent } from "react";

import { sectionIds, type SectionId } from "@/content/types";
import { currentSection } from "@/lib/section-navigation";

type LanguageSwitchProps = {
  href: string;
  className?: string;
  hrefLang?: string;
  label: string;
  ariaLabel: string;
};

export function LanguageSwitch({
  href,
  label,
  ariaLabel,
  className = "language-switch",
  hrefLang,
}: LanguageSwitchProps) {
  const pendingFragment = useRef<SectionId | null>(null);

  useEffect(() => {
    let arrivalObserver: IntersectionObserver | undefined;

    function clearPending() {
      pendingFragment.current = null;
      arrivalObserver?.disconnect();
    }

    function followFragment() {
      arrivalObserver?.disconnect();
      const fragment = sectionIds.find((id) => `#${id}` === window.location.hash);
      pendingFragment.current = fragment ?? null;

      if (!fragment || currentSection() === fragment) {
        clearPending();
        return;
      }

      const target = document.getElementById(fragment);
      if (!target) {
        clearPending();
        return;
      }

      // Native fragment navigation can still be smoothly scrolling when the
      // first click arrives. Keep that explicit destination until it reaches
      // the reading line, or the visitor chooses to scroll somewhere else.
      const headerBottom =
        document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 72;
      const readingLine = headerBottom + (window.innerHeight - headerBottom) * 0.25;
      arrivalObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            clearPending();
          }
        },
        {
          rootMargin: `-${readingLine}px 0px -${Math.max(0, window.innerHeight - readingLine - 2)}px 0px`,
        },
      );
      arrivalObserver.observe(target);
    }

    function onPointerDown(event: PointerEvent) {
      if (!(event.target instanceof Element) || !event.target.closest(".language-switch, .edition-switch")) {
        clearPending();
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        clearPending();
      }
    }

    followFragment();
    window.addEventListener("hashchange", followFragment);
    document.addEventListener("scrollend", clearPending);
    document.addEventListener("wheel", clearPending, { passive: true });
    document.addEventListener("touchmove", clearPending, { passive: true });
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);

    return () => {
      arrivalObserver?.disconnect();
      window.removeEventListener("hashchange", followFragment);
      document.removeEventListener("scrollend", clearPending);
      document.removeEventListener("wheel", clearPending);
      document.removeEventListener("touchmove", clearPending);
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  function preserveReadingPosition(event: SyntheticEvent<HTMLAnchorElement>) {
    const section = pendingFragment.current ?? currentSection();
    event.currentTarget.href = `${href}${section ? `#${section}` : ""}`;
  }

  return (
    <a
      className={className}
      href={href}
      hrefLang={hrefLang ?? (href.startsWith("/en/") ? "en" : "zh-CN")}
      aria-label={ariaLabel}
      onFocus={preserveReadingPosition}
      onPointerDown={preserveReadingPosition}
      onClick={preserveReadingPosition}
    >
      {className === "language-switch" && <GlobeSimpleIcon size={20} aria-hidden="true" />}
      {label}
    </a>
  );
}
