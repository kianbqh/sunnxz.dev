"use client";

import { useEffect, useRef } from "react";

import { useMotionPreference } from "@/lib/motion-preference";

type Context = CanvasRenderingContext2D;
type Vertex = { x: number; y: number; born: number; connected: boolean };

const passage = 3800;
const afterglow = 1100;
const meteors = [
  { delay: 180, duration: 1140, start: 0.58, height: 0.015, span: 0.24 },
  { delay: 860, duration: 840, start: 0.54, height: 0.08, span: 0.16 },
  { delay: 2360, duration: 960, start: 0.35, height: 0.04, span: 0.21 },
];

function point(ctx: Context, x: number, y: number, radius: number) {
  ctx.beginPath();
  ctx.arc(x, y, radius, 0, 2 * Math.PI);
  ctx.fill();
}

function gleam(ctx: Context, x: number, y: number, r: number, color: string) {
  const glow = ctx.createRadialGradient(x, y, 0, x, y, 6 * r);
  glow.addColorStop(0, "#fffdf7");
  glow.addColorStop(0.18, color);
  glow.addColorStop(1, color + "00");
  ctx.fillStyle = glow;
  ctx.fillRect(x - 6 * r, y - 6 * r, 12 * r, 12 * r);
  ctx.fillStyle = "#fffdf7";
  point(ctx, x, y, r);
}

function drawMeteors(ctx: Context, width: number, height: number, time: number, color: string) {
  const mobile = width < 768;
  for (const meteor of meteors) {
    const t = (time - meteor.delay) / meteor.duration;
    if (t <= 0 || t >= 1) continue;
    const distance = meteor.span * Math.min(width * (mobile ? 1.65 : 1), height * 2);
    const x = width * (meteor.start + (mobile ? 0.31 : 0)) - t * distance;
    const y = height * meteor.height + t * distance * 0.56;
    const length = distance * Math.min(t, 0.63, 2 * (1 - t));
    const light = Math.min(t * 5, 1, (1 - t) * 3);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-Math.atan(0.56));
    ctx.globalAlpha = light;
    const tail = ctx.createLinearGradient(0, 0, length, 0);
    tail.addColorStop(0, "#fff7da");
    tail.addColorStop(0.17, color);
    tail.addColorStop(1, color + "00");
    ctx.fillStyle = tail;
    ctx.beginPath();
    ctx.moveTo(0, -1.25);
    ctx.lineTo(length, 0);
    ctx.lineTo(0, 1.25);
    ctx.fill();
    gleam(ctx, 0, 0, mobile ? 1.25 : 1.8, color);

    // Fragments peel away from the trail and slow as they cool.
    ctx.fillStyle = color;
    for (let i = 0; i < 18; i++) {
      const age = (2.4 * t + i * 0.618) % 1;
      ctx.globalAlpha = light * (1 - age) ** 2;
      point(ctx, length * age * age, Math.sin(i * 13) * age * 15, 0.55 + age);
    }
    ctx.restore();
  }
}

function drawTrail(ctx: Context, path: Vertex[], now: number, color: string) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.85;
  path.forEach(({ x, y, born, connected }, i) => {
    const age = (now - born) / afterglow;
    const previous = path[i - 1];
    if (previous && connected) {
      ctx.globalAlpha = 0.6 * (1 - (now - previous.born) / afterglow);
      ctx.beginPath();
      ctx.moveTo(previous.x, previous.y);
      ctx.lineTo(x, y);
      ctx.stroke();
    }
    ctx.globalAlpha = (1 - age) ** 1.5;
    gleam(ctx, x, y, 1.2, color);
    ctx.fillStyle = color;
    for (let j = 0; j < 5; j++) {
      const angle = born + j * 2.4;
      const r = (0.5 + age) * (6 + j * 3);
      point(ctx, x + r * Math.cos(angle), y + r * Math.sin(angle) - age * 15, 0.45 + j * 0.12);
    }
  });
}

// Points along the underside of the whale in each of the two compositions.
// Gravity pulls spray off the fins, with a slight crosswind towards the shore.
const streams = {
  wide: [[.502, .423], [.55, .483], [.608, .527], [.538, .654], [.734, .586], [.805, .636], [.875, .415]],
  tall: [[.088, .678], [.208, .704], [.334, .722], [.142, .788], [.483, .759], [.693, .775], [.757, .717]],
};

function drawSpray(ctx: Context, art: DOMRect, tall: boolean, time: number, fade: number) {
  const sources = tall ? streams.tall : streams.wide;
  const size = Math.min(1.35, art.width / (tall ? 470 : 1440));
  ctx.fillStyle = "#fff9da";
  ctx.save();
  ctx.translate(art.x, art.y);
  for (let i = 0; i < 84; i++) {
    const [x, y] = sources[i % sources.length];
    const lifetime = 800 + 410 * Math.cos(11 * i);
    const t = (time / lifetime + i * .618) % 1;
    const wind = Math.sin(i * 71) * 15 + t * t * 13;
    const fall = .000062 * lifetime * lifetime * t * t;
    ctx.globalAlpha = fade * (.44 + .34 * Math.cos(i)) * Math.sin(Math.PI * t);
    ctx.beginPath();
    ctx.ellipse(x * art.width + size * wind, y * art.height + size * fall,
      size * .8, size * (.8 + 2 * t), -.09, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function MeteorSky() {
  const ref = useRef<HTMLCanvasElement>(null);
  const { enabled } = useMotionPreference();

  useEffect(() => {
    const canvas = ref.current;
    const hero = canvas?.closest<HTMLElement>("[data-story-hero]");
    const painting = hero?.querySelector<HTMLElement>(".hero-figure");
    if (!enabled || !canvas || !hero || !painting) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const stars = Array.from({ length: 90 }, () => {
      const x = Math.random();
      return {
        x,
        y: Math.random() * (0.62 - 0.48 * x),
        phase: Math.random() * Math.PI,
        radius: 0.4 + Math.random() ** 3,
      };
    });
    const path: Vertex[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let start = 0;
    let lastDraw = 0;
    let visible = false;
    let art: DOMRect | undefined;
    const tall = window.matchMedia("(max-width: 767px)");
    let pending: PointerEvent | null = null;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      if (!width || !height) return;
      const scale = Math.min(devicePixelRatio, 1.75, Math.sqrt(2_500_000 / (width * height)));
      const view = canvas.getBoundingClientRect();
      const image = painting.getBoundingClientRect();
      art = new DOMRect((image.left - view.left) * width / view.width,
        (image.top - view.top) * height / view.height, painting.offsetWidth, painting.offsetHeight);
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(height * scale);
      ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
      path.length = 0;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      pending = null;
      path.length = 0;
      ctx.clearRect(0, 0, width, height);
      canvas.dataset.motionActive = "false";
    };

    const trace = (event: PointerEvent, now: number) => {
      const bounds = canvas.getBoundingClientRect();
      if (!bounds.width || !bounds.height) return;
      const x = (event.clientX - bounds.left) * width / bounds.width;
      const y = (event.clientY - bounds.top) * height / bounds.height;
      const previous = path.at(-1);
      const distance = previous ? Math.hypot(x - previous.x, y - previous.y) : Infinity;
      if (event.type === "pointerdown") {
        // A tap draws a small constellation even when the pointer never moves.
        const size = width < 768 ? 0.68 : 1;
        for (const [dx, dy] of [[-58, 3], [-26, -17], [0, 0], [31, -28], [55, -17]]) {
          path.push({ x: x + dx * size, y: y + dy * size, born: now, connected: dx !== -58 });
        }
      } else if (distance >= 30) {
        const connected = !!previous && distance < 125 && now - previous.born < 300;
        const offset = () => (Math.random() - 0.5) * 16;
        path.push({ x: x + offset(), y: y + offset(), born: now, connected });
      }
      if (path.length > 24) path.splice(0, path.length - 24);
    };

    const draw = (now: number) => {
      if (now - lastDraw >= 1000 / 32) {
        lastDraw = now;
        const time = now - start;
        if (pending) trace(pending, now);
        pending = null;
        while (path.length && now - path[0].born >= afterglow) path.shift();
        if (time >= passage && !path.length) return stop();
        ctx.clearRect(0, 0, width, height);
        const color = document.documentElement.dataset.theme === "night" ? "#91eaff" : "#ffb56b";
        if (time < passage) {
          const envelope = Math.max(0, Math.min(1, time / 450, (passage - time) / 750));
          if (art) drawSpray(ctx, art, tall.matches, time, envelope);
          const count = Math.min(stars.length, Math.ceil(width / 15));
          ctx.fillStyle = "#fff8e5";
          for (let i = 0; i < count; i++) {
            const star = stars[i];
            ctx.globalAlpha = envelope * Math.sin(time / 710 + star.phase) ** 4 * 0.9;
            point(ctx, star.x * width, star.y * height, star.radius);
          }
          drawMeteors(ctx, width, height, time, color);
        }
        drawTrail(ctx, path, now, color);
      }
      frame = requestAnimationFrame(draw);
    };
    const play = () => {
      if (frame || document.hidden || !visible) return;
      canvas.dataset.motionActive = "true";
      frame = requestAnimationFrame(draw);
    };
    const pointer = (event: PointerEvent) => {
      if (!visible || document.hidden || !event.isPrimary) return;
      if (event.type === "pointermove" && !event.movementX && !event.movementY) return;
      if (event.target instanceof Element && event.target.closest('a, button:not([aria-controls="project-atlas"]), summary, dialog')) return;
      if (pending?.type !== "pointerdown") pending = event;
      play();
    };
    const resizeObserver = new ResizeObserver(resize);
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      stop();
      if (visible) {
        start = performance.now();
        play();
      }
    });
    resizeObserver.observe(canvas);
    resizeObserver.observe(painting);
    observer.observe(canvas);
    hero.addEventListener("pointermove", pointer, { passive: true });
    hero.addEventListener("pointerdown", pointer, { passive: true });
    document.addEventListener("visibilitychange", stop);
    return () => {
      observer.disconnect();
      resizeObserver.disconnect();
      hero.removeEventListener("pointermove", pointer);
      hero.removeEventListener("pointerdown", pointer);
      document.removeEventListener("visibilitychange", stop);
      stop();
    };
  }, [enabled]);

  return (
    <canvas
      ref={ref}
      className="particle-flow"
      data-particle-flow="hero"
      data-motion-active="false"
      aria-hidden="true"
    />
  );
}
