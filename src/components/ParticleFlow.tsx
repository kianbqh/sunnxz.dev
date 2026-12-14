"use client";

import { useEffect, useRef } from "react";

import { useMotionPreference } from "@/lib/motion-preference";

type ParticleFlowVariant = "flagship" | "research";
type Context = CanvasRenderingContext2D;
const turn = Math.PI * 2;
const duration = 4200;
const frameInterval = 1000 / 30;

function dot(ctx: Context, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, turn);
  ctx.fill();
}

function createTraces(ctx: Context, width: number, height: number) {
  const count = Math.max(14, Math.min(36, Math.round(width / 30)));
  const traces = Array.from({ length: count }, () => ({
    offset: Math.random(),
    speed: 0.04 + Math.random() * 0.06,
    lane: Math.random() - 0.5,
    radius: 0.8 + Math.random(),
  }));

  return (time: number, opacity: number) => {
    ctx.fillStyle = "#b9faff";
    ctx.strokeStyle = "#5ed3ef";
    for (const trace of traces) {
      const t = (trace.offset + time * trace.speed) % 1;
      const x = width * t;
      const y = height * (0.52 + trace.lane * (0.8 - 0.64 * t));
      const alpha = opacity * Math.min(1, t * 8, (1 - t) * 8);
      ctx.globalAlpha = alpha * 0.38;
      ctx.beginPath();
      ctx.moveTo(x - width * 0.025, y + height * trace.lane * 0.016);
      ctx.lineTo(x, y);
      ctx.stroke();
      ctx.globalAlpha = alpha * 0.86;
      dot(ctx, x, y, trace.radius);
    }
  };
}

export function ParticleFlow({ variant }: { variant: ParticleFlowVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { enabled } = useMotionPreference();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !enabled) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let frame = 0;
    let start = 0;
    let lastDraw = 0;
    let render: (time: number, opacity: number) => void;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      render = createTraces(ctx, width, height);
    };
    const resizeObserver = new ResizeObserver(resize);
    const stop = () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      canvas.dataset.motionActive = "false";
      ctx.clearRect(0, 0, width, height);
    };

    // One short glimmer per viewport entry. The artwork is static afterwards.
    const draw = (now: number) => {
      const elapsed = now - start;
      if (elapsed >= duration) {
        stop();
        return;
      }
      if (now - lastDraw >= frameInterval) {
        lastDraw = now;
        ctx.clearRect(0, 0, width, height);
        render(elapsed / 1000, Math.min(1, (duration - elapsed) / 700));
      }
      frame = requestAnimationFrame(draw);
    };
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting || document.hidden) return;
      resize();
      resizeObserver.observe(canvas);
      canvas.dataset.motionActive = "true";
      start = performance.now();
      frame = requestAnimationFrame(draw);
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", stop);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", stop);
      stop();
    };
  }, [enabled]);

  return (
    <canvas
      ref={canvasRef}
      className="particle-flow"
      data-particle-flow={variant}
      data-motion-active="false"
      aria-hidden="true"
    />
  );
}
