"use client";

import { PauseIcon, PlayIcon } from "@phosphor-icons/react";

import { setMotionPaused, useMotionPreference } from "@/lib/motion-preference";

export function MotionToggle({ locale }: { locale: "zh" | "en" }) {
  const { ready, enabled, paused, systemReduced } = useMotionPreference();
  const labels = locale === "zh"
    ? {
        pause: "暂停动效",
        enable: "开启动效",
        reduced: "已减少动效",
        system: "已遵循系统的减少动态效果设置",
      }
    : {
        pause: "Pause motion",
        enable: "Enable motion",
        reduced: "Motion reduced",
        system: "Following your system's reduced motion setting",
      };
  const label = systemReduced
    ? labels.reduced
    : paused
      ? labels.enable
      : labels.pause;

  return (
    <button
      type="button"
      className="motion-toggle"
      data-motion-toggle
      data-motion-enabled={enabled}
      disabled={!ready || systemReduced}
      aria-label={systemReduced ? labels.system : label}
      title={systemReduced ? labels.system : label}
      onClick={() => setMotionPaused(!paused)}
    >
      {paused && !systemReduced ? (
        <PlayIcon size={18} aria-hidden="true" />
      ) : (
        <PauseIcon size={18} aria-hidden="true" />
      )}
      <span className="motion-toggle-label">{label}</span>
    </button>
  );
}
