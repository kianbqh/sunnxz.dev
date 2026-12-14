"use client";

import { ArrowLeftIcon, ArrowRightIcon, HandSwipeLeftIcon } from "@phosphor-icons/react";
import { useEffect, useRef, useState } from "react";

import type { Locale } from "@/content/types";
import { render, sample } from "@/lib/sculpture";
import styles from "./Sculpture.module.css";

const names = {
  zh: ["三叶结", "五叶结", "双环"],
  en: ["Trefoil", "Cinquefoil", "Figure eight"],
};

export function Sculpture({ locale }: { locale: Locale }) {
  const zh = locale === "zh";
  const canvas = useRef<HTMLCanvasElement>(null);
  const pose = useRef({ yaw: 0, pitch: 0 });
  const [ready, setReady] = useState(false);
  const [shape, setShape] = useState(0);
  const labels = names[locale];

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx || typeof ResizeObserver === "undefined") return;
    const cloud = sample(shape);
    const angle = pose.current;
    let frame = 0;
    let drag: { id: number; x: number; y: number } | undefined;
    const draw = () => {
      frame = 0;
      render(ctx, cloud, angle.yaw - 0.065, angle.pitch + 0.14, -0.34);
    };
    // Coalesce drag events into one redraw without an idle animation loop.
    const requestDraw = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const size = new ResizeObserver(() => {
      if (!el.clientWidth || !el.clientHeight) return;
      cancelAnimationFrame(frame);
      const ratio = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * ratio);
      el.height = Math.round(el.clientHeight * ratio);
      draw();
      setReady(true);
    });
    const start = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0) return;
      el.setPointerCapture(event.pointerId);
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY };
    };
    const move = (event: PointerEvent) => {
      if (event.pointerId !== drag?.id) return;
      angle.yaw += (event.clientX - drag.x) * 5 / el.clientWidth;
      angle.pitch -= (event.clientY - drag.y) * 5 / el.clientWidth;
      drag.x = event.clientX;
      drag.y = event.clientY;
      requestDraw();
    };
    const stop = () => { drag = undefined; };
    const key = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowLeft": angle.yaw -= 0.2; break;
        case "ArrowRight": angle.yaw += 0.2; break;
        case "ArrowDown": angle.pitch -= 0.2; break;
        case "ArrowUp": angle.pitch += 0.2; break;
        case "Home": Object.assign(angle, { yaw: 0, pitch: 0 }); break;
        default: return;
      }
      event.preventDefault();
      requestDraw();
    };
    size.observe(el);
    el.addEventListener("pointerdown", start);
    el.addEventListener("pointermove", move);
    el.addEventListener("lostpointercapture", stop);
    el.addEventListener("keydown", key);
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      el.removeEventListener("pointerdown", start);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("lostpointercapture", stop);
      el.removeEventListener("keydown", key);
    };
  }, [shape]);

  const instructions = zh
    ? "，拖动或按方向键旋转，Home 键复位"
    : ". Drag or use arrow keys to rotate. Home resets the view.";
  return (
    <figure className={styles.figure}>
      <div className={`artboard ${styles.board}`}>
        <svg aria-hidden="true" className={styles.orbit} viewBox="0 0 720 590" fill="none">
          <g stroke="currentColor">
            <ellipse cx="360" cy="295" rx="357" ry="142" transform="rotate(-26 360 295)" />
            <circle cx="360" cy="295" r="274" strokeDasharray="2 5" />
            <path d="M48 71h14m-7-7v14m603-7h14m-7-7v14M48 519h14m-7-7v14m603-7h14m-7-7v14" />
          </g>
          <g fill="var(--sun)">
            <circle cx="39" cy="451" r="5" /><circle cx="613" cy="190" r="4" />
          </g>
        </svg>
        <canvas
          ref={canvas}
          data-painted={ready || undefined}
          tabIndex={ready ? 0 : -1}
          role="img"
          aria-label={labels[shape] + (ready ? instructions : "")}
        />
      </div>
      <figcaption>
        <div className={`shape-selector ${styles.selector}`}>
          <button
            type="button"
            disabled={!ready}
            aria-label={zh ? "上一个形状" : "Previous shape"}
            onClick={() => setShape((shape + labels.length - 1) % labels.length)}
          >
            <ArrowLeftIcon aria-hidden="true" size={19} />
          </button>
          <span aria-live="polite" aria-atomic="true">
            <b>{labels[shape]}</b>
            <small>0{shape + 1} / 0{labels.length}</small>
          </span>
          <button
            type="button"
            disabled={!ready}
            aria-label={zh ? "下一个形状" : "Next shape"}
            onClick={() => setShape((shape + 1) % labels.length)}
          >
            <ArrowRightIcon aria-hidden="true" size={19} />
          </button>
        </div>
        <span className={styles.hint} aria-hidden={!ready}>
          <HandSwipeLeftIcon size={16} aria-hidden="true" />
          {zh ? "拖动旋转" : "Drag to rotate"}
        </span>
      </figcaption>
    </figure>
  );
}
