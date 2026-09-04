"use client";

import { useSyncExternalStore } from "react";

const storageKey = "kian-motion-paused";

type MotionPreference = {
  ready: boolean;
  enabled: boolean;
  paused: boolean;
  systemReduced: boolean;
};

// The server and hydration render are deliberately static. Motion only starts
// once the browser preference and saved choice have both been checked.
const serverSnapshot: MotionPreference = {
  ready: false,
  enabled: false,
  paused: false,
  systemReduced: false,
};

let snapshot = serverSnapshot;
let media: MediaQueryList | undefined;
let stopListening: (() => void) | undefined;
const listeners = new Set<() => void>();

function readPaused() {
  try {
    return window.localStorage.getItem(storageKey) === "true";
  } catch {
    // A private browser can reject storage without disabling the control.
    return snapshot.paused;
  }
}

function publish(paused: boolean, systemReduced: boolean) {
  const enabled = !paused && !systemReduced;
  document.documentElement.dataset.motion = enabled ? "on" : "off";

  if (
    snapshot.ready &&
    snapshot.paused === paused &&
    snapshot.systemReduced === systemReduced
  ) {
    return;
  }

  snapshot = { ready: true, enabled, paused, systemReduced };
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  if (!stopListening) {
    media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onMediaChange = () => publish(snapshot.paused, media!.matches);
    const onStorage = (event: StorageEvent) => {
      if (event.key === storageKey || event.key === null) {
        publish(readPaused(), media!.matches);
      }
    };

    media.addEventListener("change", onMediaChange);
    window.addEventListener("storage", onStorage);
    stopListening = () => {
      media?.removeEventListener("change", onMediaChange);
      window.removeEventListener("storage", onStorage);
    };
    publish(readPaused(), media.matches);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0) {
      stopListening?.();
      stopListening = undefined;
      media = undefined;
    }
  };
}

export function setMotionPaused(paused: boolean) {
  if (typeof window === "undefined") {
    return;
  }

  try {
    window.localStorage.setItem(storageKey, String(paused));
  } catch {
    // Keep the choice for this page even when persistent storage is blocked.
  }

  publish(
    paused,
    media?.matches ?? window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
}

export function useMotionPreference() {
  return useSyncExternalStore(subscribe, () => snapshot, () => serverSnapshot);
}
