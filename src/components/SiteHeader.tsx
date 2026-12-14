"use client";

import { GithubLogoIcon, ListIcon, XIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState, type MouseEvent } from "react";

import type { SiteContent } from "@/content/types";
import { currentSection, focusSection } from "@/lib/section-navigation";

import { LanguageSwitch } from "./LanguageSwitch";
import { ThemeToggle } from "./ThemeToggle";

export function SiteHeader({ content, classic = false }: { content: SiteContent; classic?: boolean }) {
  const menu = useRef<HTMLDetailsElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("#top");
  const github = content.contact.links.find((link) => link.id === "github");
  const zh = content.locale === "zh";
  const root = zh ? "/" : "/en/";
  // Before hydration, <summary> supplies its own native expanded semantics.
  const [expanded, setExpanded] = useState<boolean>();

  useEffect(() => {
    function update() {
      setScrolled(window.scrollY > 16);
      setActive(`#${currentSection() ?? "top"}`);
    }

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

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
    <header className="site-header" data-scrolled={scrolled}>
      <div className="shell header-inner">
        <a
          className="wordmark"
          href="#top"
          aria-label={content.ui.homeLabel}
          onClick={onSectionClick}
        >
          <svg aria-hidden="true" viewBox="0 0 48 42" width="42" height="38">
            <path d="M7 23a17 17 0 0 1 34 0" fill="var(--sun)" />
            <path d="M3 26q5-3 10 0t10 0 10 0 11 0M9 33q4-3 9 0t10 0 10 0" stroke="currentColor" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </svg>
          {content.identity.name}
        </a>

        <nav className="primary-nav" aria-label={content.ui.menuLabel}>
          {[
            { label: content.locale === "zh" ? "首页" : "Home", href: "#top" },
            ...content.navigation,
          ].map((item) => (
            <a
              key={item.href}
              className="desktop-nav-link"
              href={item.href}
              aria-current={active === item.href ? "location" : undefined}
              onClick={onSectionClick}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-controls">
          {github && (
            <a className="header-github icon-control" href={github.href} target="_blank" rel="noreferrer"
              aria-label={`${github.label} (${content.ui.externalLabel})`}>
              <GithubLogoIcon weight="fill" size={23} aria-hidden="true" />
            </a>
          )}
          <span className="header-divider" aria-hidden="true" />
          <LanguageSwitch
            className="edition-switch"
            href={classic ? root : root + "classic/"}
            hrefLang={content.lang}
            label={classic ? (zh ? "新版" : "New") : (zh ? "经典" : "Classic")}
            ariaLabel={classic ? (zh ? "查看新版" : "View new design") : (zh ? "查看经典版" : "View classic design")}
          />
          <LanguageSwitch
            href={content.languageSwitch.href + (classic ? "classic/" : "")}
            label={content.languageSwitch.label}
            ariaLabel={content.ui.languageLabel}
          />
          {!classic && <ThemeToggle locale={content.locale} />}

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
                <a key={item.href} href={item.href} onClick={onSectionClick}
                  aria-current={active === item.href ? "location" : undefined}>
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
