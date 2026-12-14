"use client";

import { MoonStarsIcon, SunIcon } from "@phosphor-icons/react";
import { useRef, type MouseEvent } from "react";

import type { Locale } from "@/content/types";
import styles from "./ThemeToggle.module.css";

type Switch = { theme: "day" | "night"; view?: ViewTransition };

export function ThemeToggle({ locale }: { locale: Locale }) {
  const pending = useRef<Switch | null>(null);

  async function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const button = event.currentTarget;
    const root = document.documentElement;
    const previous = pending.current;
    const from = previous?.theme ?? root.dataset.theme;
    const next: Switch = { theme: from === "night" ? "day" : "night" };
    pending.current = next;
    previous?.view?.skipTransition();

    function apply() {
      if (pending.current !== next || !button.isConnected) return;
      root.dataset.theme = next.theme;
      try {
        localStorage.setItem("kian-theme", next.theme);
      } catch {
        // Theme switching still works when the browser blocks storage.
      }
    }

    try {
      // A second click during loading cancels the pending change.
      if (next.theme === root.dataset.theme) return;
      const image = new Image();
      const suffix = matchMedia("(max-width: 767px)").matches ? "-mobile" : "";
      image.src = `/images/coast-${next.theme}${suffix}.webp`;
      try {
        await image.decode?.();
      } catch {
        // Keep the existing scene and preference if the new art is unavailable.
        return;
      }
      if (pending.current !== next || !button.isConnected) return;
      if (root.dataset.motion !== "on" || !document.startViewTransition) {
        apply();
        return;
      }

      const { left, top, width, height } = button.getBoundingClientRect();
      const x = left + width / 2;
      const y = top + height / 2;
      const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
      root.style.setProperty("--eclipse-origin", `${x}px ${y}px`);
      root.style.setProperty("--eclipse-radius", `${Math.ceil(radius)}px`);
      root.classList.add(styles.eclipse);

      try {
        next.view = document.startViewTransition(apply);
        // A skipped transition still invokes the update callback.
        await next.view.ready.catch(() => undefined);
        await next.view.finished;
      } catch {
        apply();
      }
    } finally {
      if (pending.current === next) {
        pending.current = null;
        root.classList.remove(styles.eclipse);
        root.style.removeProperty("--eclipse-origin");
        root.style.removeProperty("--eclipse-radius");
      }
    }
  }

  return (
    <button type="button" className="theme-toggle icon-control" onClick={toggleTheme}>
      <span className="day-only">
        <MoonStarsIcon size={22} aria-hidden="true" />
        <span className="sr-only">{locale === "zh" ? "切换到夜景" : "Switch to night"}</span>
      </span>
      <span className="night-only">
        <SunIcon size={23} aria-hidden="true" />
        <span className="sr-only">{locale === "zh" ? "切换到日景" : "Switch to day"}</span>
      </span>
    </button>
  );
}
