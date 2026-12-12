"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

import type { SiteContent } from "@/content/types";
import { currentSection, focusSection } from "@/lib/section-navigation";

import { LanguageSwitch } from "./LanguageSwitch";

type SiteHeaderProps = {
  content: SiteContent;
  children?: ReactNode;
  classic?: boolean;
};

export function SiteHeader({ content, children, classic = false }: SiteHeaderProps) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [section, setSection] = useState<string | null>(null);
  useEffect(() => {
    let frame = 0;
    function update() {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setSection(currentSection());
      });
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);
  // Before hydration, <summary> supplies its own native expanded semantics.
  const [expanded, setExpanded] = useState<boolean>();

  useEffect(() => {
    const disclosure = menu.current;

    if (!disclosure) {
      return;
    }

    function close(returnFocus = false) {
      if (!disclosure?.open) {
        return;
      }

      disclosure.open = false;

      if (returnFocus) {
        disclosure.querySelector("summary")?.focus({ preventScroll: true });
      }
    }

    function onPointerDown(event: PointerEvent) {
      if (event.target instanceof Node && !disclosure?.contains(event.target)) {
        close(disclosure?.contains(document.activeElement));
      }
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape" && disclosure?.open) {
        event.preventDefault();
        close(true);
      }
    }

    const desktop = window.matchMedia("(min-width: 768px)");

    function onViewportChange() {
      if (desktop.matches) {
        close();
      }
    }

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onViewportChange);

    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onViewportChange);
    };
  }, []);

  function onSectionClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const id = event.currentTarget.hash.slice(1);

    if (menu.current) {
      menu.current.open = false;
    }

    // Retain ordinary URL/hash behavior, then make Tab continue in the section.
    requestAnimationFrame(() => focusSection(id));
  }

  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a
          className="wordmark"
          href="#top"
          aria-label={content.ui.homeLabel}
          onClick={onSectionClick}
        >
          {!classic && (
            <svg width="35" height="35" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.7">
              {[0, 60, 120].map((turn) => (
                <ellipse key={turn} cx="20" cy="20" rx="18" ry="8.5" transform={`rotate(${turn} 20 20)`} />
              ))}
            </svg>
          )}
          {content.identity.name}
        </a>

        <div className="header-controls">
          <nav className="primary-nav" aria-label={content.ui.menuLabel}>
            {content.navigation.map((item) => (
              <a
                key={item.href}
                className="desktop-nav-link"
                aria-current={section === item.href.slice(1) ? "location" : undefined}
                href={item.href}
                onClick={onSectionClick}
              >
                {item.label}
              </a>
            ))}
            <LanguageSwitch
              className="edition-switch"
              href={classic ? (content.locale === "zh" ? "/" : "/en/") : (content.locale === "zh" ? "/classic/" : "/en/classic/")}
              hrefLang={content.lang}
              label={classic ? (content.locale === "zh" ? "新版" : "New") : (content.locale === "zh" ? "旧版" : "Classic")}
              ariaLabel={classic ? (content.locale === "zh" ? "查看新版" : "View new design") : (content.locale === "zh" ? "查看旧版" : "View classic design")}
            />
            <LanguageSwitch
              href={content.languageSwitch.href + (classic ? "classic/" : "")}
              label={content.languageSwitch.label}
              ariaLabel={content.ui.languageLabel}
            />
          </nav>

          {children}

          <details
            className="mobile-menu"
            ref={menu}
            onToggle={(event) => setExpanded(event.currentTarget.open)}
            onBlur={(event) => {
              if (
                event.relatedTarget instanceof Node &&
                !event.currentTarget.contains(event.relatedTarget)
              ) {
                event.currentTarget.open = false;
              }
            }}
          >
            <summary
              className="menu-toggle"
              aria-label={content.ui.menuLabel}
              aria-controls="mobile-section-navigation"
              aria-expanded={expanded}
            >
              <ListIcon className="menu-open-icon" size={22} aria-hidden="true" />
              <XIcon className="menu-close-icon" size={22} aria-hidden="true" />
            </summary>
            <nav
              className="mobile-menu-panel"
              id="mobile-section-navigation"
              aria-label={content.ui.menuLabel}
            >
              {content.navigation.map((item) => (
                <a key={item.href} href={item.href} onClick={onSectionClick}>
                  {item.label}
                </a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
