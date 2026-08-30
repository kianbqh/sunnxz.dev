"use client";

import { lazy, Suspense, useEffect, useState } from "react";

const DesktopMotion = lazy(() =>
  import("@/components/DesktopMotion").then((module) => ({
    default: module.DesktopMotion,
  })),
);

export function PageMotion() {
  const [motionEnabled, setMotionEnabled] = useState(false);

  useEffect(() => {
    const query = window.matchMedia(
      "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
    );
    const syncPreference = () => setMotionEnabled(query.matches);

    syncPreference();
    query.addEventListener("change", syncPreference);

    return () => query.removeEventListener("change", syncPreference);
  }, []);

  return motionEnabled ? (
    <Suspense fallback={null}>
      <DesktopMotion />
    </Suspense>
  ) : null;
}
