"use client";

import { useSyncExternalStore } from "react";

const media = typeof window === "undefined"
  ? null
  : window.matchMedia("(prefers-reduced-motion: reduce)");

function subscribe(listener: () => void) {
  const sync = () => {
    document.documentElement.dataset.motion = media?.matches ? "off" : "on";
    listener();
  };
  media?.addEventListener("change", sync);
  sync();
  return () => media?.removeEventListener("change", sync);
}

export function useMotionPreference() {
  // Keep server output and hydration still until the browser has been checked.
  const enabled = useSyncExternalStore(subscribe, () => media?.matches === false, () => false);
  return { enabled };
}
