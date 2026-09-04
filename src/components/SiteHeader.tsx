"use client";

import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";

import type { SiteContent } from "@/content/types";
import { focusSection } from "@/lib/section-navigation";

import { LanguageSwitch } from "./LanguageSwitch";

type SiteHeaderProps = {
  content: SiteContent;
  children?: ReactNode;
};

export function SiteHeader({ content, children }: SiteHeaderProps) {
  const menu = useRef<HTMLDetailsElement>(null);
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
          {content.identity.name}
        </a>

        <div className="header-controls">
          <nav className="primary-nav" aria-label={content.ui.menuLabel}>
            {content.navigation.map((item) => (
              <a
                key={item.href}
                className="desktop-nav-link"
                href={item.href}
                onClick={onSectionClick}
              >
                {item.label}
              </a>
            ))}
            <LanguageSwitch
              href={content.languageSwitch.href}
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
