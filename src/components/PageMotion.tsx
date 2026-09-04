"use client";

import { lazy, Suspense, useSyncExternalStore } from "react";

import { useMotionPreference } from "@/lib/motion-preference";

const DesktopMotion = lazy(() =>
  import("@/components/DesktopMotion").then((module) => ({
    default: module.DesktopMotion,
  })),
);

const desktopQuery = "(min-width: 960px)";

function subscribeDesktop(listener: () => void) {
  const query = window.matchMedia(desktopQuery);
  query.addEventListener("change", listener);
  return () => query.removeEventListener("change", listener);
}

export function PageMotion() {
  const { enabled } = useMotionPreference();
  const isDesktop = useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(desktopQuery).matches,
    () => false,
  );

  return enabled && isDesktop ? (
    <Suspense fallback={null}>
      <DesktopMotion />
    </Suspense>
  ) : null;
}
