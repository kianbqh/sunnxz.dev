"use client";

import { ArrowLeftIcon, ArrowRightIcon, HandSwipeLeftIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/content/types";
import { useMotionPreference } from "@/lib/motion-preference";
import { render, sample } from "@/lib/sculpture";

const names = {
  zh: ["三叶结", "五叶结", "双环"],
  en: ["Trefoil", "Cinquefoil", "Figure eight"],
};

export function Sculpture({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const { enabled, ready } = useMotionPreference();
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ yaw: 0, pitch: 0, time: 0 });
  const [shape, setShape] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || !ready) return;
    const cloud = sample(shape);
    const angle = pose.current;
    let frame = 0;
    let last = 0;
    let visible = false;
    let drag: { id: number; x: number; y: number } | undefined;
    const draw = () => {
      const t = angle.time;
      render(ctx, cloud, angle.yaw - 0.065 + 0.38 * Math.sin(t),
        angle.pitch + 0.14 + 0.26 * Math.sin(t * 1.2), -0.34 + 0.27 * Math.sin(t * 0.8));
    };
    function tick(now: number) {
      if (now - last >= 1000 / 26) {
        angle.time += Math.min(now - last, 65) / 2300;
        draw();
        last = now;
      }
      frame = requestAnimationFrame(tick);
    }
    function sync() {
      cancelAnimationFrame(frame);
      if (visible && enabled && !drag && !document.hidden) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    }
    const size = new ResizeObserver(() => {
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      draw();
      el.dataset.painted = "true";
    });
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      el.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
      sync();
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      angle.yaw += (event.clientX - drag.x) * 5 / el.clientWidth;
      angle.pitch -= (event.clientY - drag.y) * 5 / el.clientWidth;
      drag.x = event.clientX;
      drag.y = event.clientY;
      draw();
    };
    const stop = () => { drag = undefined; sync(); };
    const key = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft": angle.yaw -= 0.2; break;
        case "ArrowRight": angle.yaw += 0.2; break;
        case "ArrowDown": angle.pitch -= 0.2; break;
        case "ArrowUp": angle.pitch += 0.2; break;
        case "Home": Object.assign(angle, { yaw: 0, pitch: 0, time: 0 }); break;
        default: return;
      }
      event.preventDefault();
      draw();
    };
    size.observe(el);
    view.observe(el);
    document.addEventListener("visibilitychange", sync);
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", stop);
    el.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      view.disconnect();
      document.removeEventListener("visibilitychange", sync);
      el.removeEventListener("pointerdown", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", stop);
      el.removeEventListener("keydown", key);
    };
  }, [enabled, ready, shape]);

  return (
    <figure className="sculpture">
      <div className="artboard" data-hero-visual>
        <svg aria-hidden="true" className="orbit" viewBox="0 0 720 590" fill="none">
          <g stroke="currentColor">
            <ellipse cx="360" cy="295" rx="357" ry="142" transform="rotate(-26 360 295)" />
            <circle cx="360" cy="295" r="274" strokeDasharray="2 5" />
            <path d="M48 71h14m-7-7v14m603-7h14m-7-7v14M48 519h14m-7-7v14m603-7h14m-7-7v14" />
          </g>
          <g fill="#2149ed">
            <circle cx="39" cy="451" r="5" /><circle cx="613" cy="190" r="4" />
          </g>
        </svg>
        <canvas ref={canvas} data-particle-flow="hero" data-motion-active={enabled}
          tabIndex={ready ? 0 : -1} role="img"
          aria-label={names[locale][shape] + (zh ? "，拖动或按方向键旋转，Home 键复位" : ". Drag or use arrow keys to rotate. Home resets the view.")} />
      </div>
      <figcaption>
        <div className="shape-selector">
          <button type="button" disabled={!ready} aria-label={zh ? "上一个形状" : "Previous shape"}
            onClick={() => setShape((shape + 2) % 3)}><ArrowLeftIcon size={19} /></button>
          <span aria-live="polite"><b>0{shape + 1}</b> / 03　{names[locale][shape]}</span>
          <button type="button" disabled={!ready} aria-label={zh ? "下一个形状" : "Next shape"}
            onClick={() => setShape((shape + 1) % 3)}><ArrowRightIcon size={19} /></button>
        </div>
        <span className="drag-hint"><HandSwipeLeftIcon size={18} aria-hidden="true" />{zh ? "拖动旋转" : "Drag to rotate"}</span>
      </figcaption>
    </figure>
  );
}
