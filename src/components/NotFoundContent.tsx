"use client";

import { useEffect, useSyncExternalStore } from "react";

const copy = {
  zh: {
    lang: "zh-CN",
    title: "找不到页面 | Kian",
    heading: "这个页面不在这里",
    description: "链接可能已失效，回主页继续看看。",
    homeLabel: "返回主页",
    homeHref: "/",
    languageLabel: "EN",
    languageHref: "/en/",
    languageDescription: "访问英文主页",
  },
  en: {
    lang: "en",
    title: "Page not found | Kian",
    heading: "This page isn't here",
    description: "The link may be out of date. Head back home to continue.",
    homeLabel: "Back to home",
    homeHref: "/en/",
    languageLabel: "中文",
    languageHref: "/",
    languageDescription: "Visit the Chinese homepage",
  },
} as const;

function subscribeToLocation(onChange: () => void) {
  window.addEventListener("popstate", onChange);
  return () => window.removeEventListener("popstate", onChange);
}

function getBrowserLocale() {
  return /^\/en(?:\/|$)/u.test(window.location.pathname) ? "en" : "zh";
}

function getStaticLocale() {
  return "zh" as const;
}

export function NotFoundContent() {
  // A static host serves the same 404.html at every unknown URL. The initial
  // Chinese document remains usable without JavaScript; hydrate into the
  // English copy only when the requested path belongs to /en/.
  const locale = useSyncExternalStore(
    subscribeToLocation,
    getBrowserLocale,
    getStaticLocale,
  );
  const content = copy[locale];

  useEffect(() => {
    document.documentElement.lang = content.lang;
  }, [content.lang]);

  return (
    <main className="not-found-page shell" aria-labelledby="not-found-title">
      <title>{content.title}</title>
      <meta name="description" content={content.description} />
      <div className="not-found-content">
        <a
          className="wordmark"
          href={content.homeHref}
          aria-label={`Kian · ${content.homeLabel}`}
        >
          Kian
        </a>
        <p className="not-found-code">404</p>
        <h1 id="not-found-title">{content.heading}</h1>
        <p>{content.description}</p>
        <div className="hero-actions">
          <a className="button button-primary" href={content.homeHref}>
            {content.homeLabel}
          </a>
          <a
            className="button button-secondary"
            href={content.languageHref}
            aria-label={content.languageDescription}
            hrefLang={locale === "zh" ? "en" : "zh-CN"}
          >
            {content.languageLabel}
          </a>
        </div>
      </div>
    </main>
  );
}
