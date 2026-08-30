"use client";

import type { MouseEvent } from "react";

type LanguageSwitchProps = {
  href: "/" | "/en/";
  label: "EN" | "中文";
  ariaLabel: string;
};

export function LanguageSwitch({
  href,
  label,
  ariaLabel,
}: LanguageSwitchProps) {
  function preserveHash(event: MouseEvent<HTMLAnchorElement>) {
    const hash = window.location.hash;

    if (!hash) {
      return;
    }

    event.currentTarget.href = `${window.location.origin}${href}${hash}`;
  }

  return (
    <a
      className="language-switch"
      href={href}
      hrefLang={href === "/" ? "zh-CN" : "en"}
      aria-label={ariaLabel}
      onClick={preserveHash}
    >
      {label}
    </a>
  );
}
