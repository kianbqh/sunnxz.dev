"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

gsap.registerPlugin(useGSAP);

type ParticleFlowVariant = "hero" | "flagship" | "research";

type Particle = {
  offset: number;
  speed: number;
  sourceY: number;
  targetY: number;
  amplitude: number;
  frequency: number;
  phase: number;
  radius: number;
  alpha: number;
  warm: boolean;
};

const variantSeed: Record<ParticleFlowVariant, number> = {
  hero: 3109,
  flagship: 3109,
  research: 9059,
};

type Point = { x: number; y: number };

function createRandom(seed: number) {
  let value = seed >>> 0;

  return () => {
    value += 0x6d2b79f5;
    let mixed = value;
    mixed = Math.imul(mixed ^ (mixed >>> 15), mixed | 1);
    mixed ^= mixed + Math.imul(mixed ^ (mixed >>> 7), mixed | 61);
    return ((mixed ^ (mixed >>> 14)) >>> 0) / 4294967296;
  };
}

function smoothStep(value: number) {
  const clamped = Math.min(1, Math.max(0, value));
  return clamped * clamped * (3 - 2 * clamped);
}

function createParticles(
  variant: ParticleFlowVariant,
  width: number,
  height: number,
) {
  const random = createRandom(variantSeed[variant]);
  const areaCount = Math.round((width * height) / 20_000);
  const count = Math.min(variant === "flagship" ? 58 : 46, Math.max(18, areaCount));
  const targetCenter = variant === "research" ? 0.56 : 0.58;

  return Array.from({ length: count }, (): Particle => {
    const sourceY = 0.16 + random() * 0.68;

    return {
      offset: random(),
      speed: 0.035 + random() * 0.048,
      sourceY,
      targetY: targetCenter + (random() - 0.5) * 0.13,
      amplitude: 0.012 + random() * 0.042,
      frequency: 7 + random() * 9,
      phase: random() * Math.PI * 2,
      radius: 0.65 + random() * 1.45,
      alpha: 0.22 + random() * 0.48,
      warm: random() > 0.22,
    };
  });
}

function setPoint(
  particle: Particle,
  progress: number,
  width: number,
  height: number,
  point: Point,
) {
  const convergence = smoothStep((progress - 0.08) / 0.78);
  const wave =
    Math.sin(progress * particle.frequency + particle.phase) *
    particle.amplitude *
    (1 - convergence * 0.72);
  const y =
    particle.sourceY +
    (particle.targetY - particle.sourceY) * convergence * 0.84 +
    wave;

  point.x = (-0.08 + progress * 1.16) * width;
  point.y = y * height;
}

export function ParticleFlow({ variant }: { variant: ParticleFlowVariant }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      const context = canvas?.getContext("2d", { alpha: true });

      if (!canvas || !context) {
        return;
      }

      const media = window.matchMedia("(prefers-reduced-motion: no-preference)");

      let width = 0;
      let height = 0;
      let elapsed = 0;
      let frameAccumulator = 0;
      let particles: Particle[] = [];
      let inView = false;
      let motionAllowed = media.matches;
      let tickerAttached = false;
      let frameInterval = 1000 / 45;
      const point: Point = { x: 0, y: 0 };
      const tail: Point = { x: 0, y: 0 };

      const draw = () => {
        context.clearRect(0, 0, width, height);
        context.lineCap = "round";

        particles.forEach((particle) => {
          const progress = (particle.offset + elapsed * particle.speed) % 1;
          const trailLength = 0.018 + particle.radius * 0.006;

          if (progress <= trailLength) {
            return;
          }

          setPoint(particle, progress, width, height, point);
          setPoint(
            particle,
            progress - trailLength,
            width,
            height,
            tail,
          );
          const edgeFade =
            smoothStep(progress / 0.12) * smoothStep((1 - progress) / 0.16);
          const alpha = particle.alpha * edgeFade;

          context.beginPath();
          context.moveTo(tail.x, tail.y);
          context.lineTo(point.x, point.y);
          context.lineWidth = Math.max(0.55, particle.radius * 0.62);
          context.globalAlpha = alpha * (particle.warm ? 0.55 : 0.42);
          context.strokeStyle = particle.warm ? "#e2a446" : "#f0ece2";
          context.stroke();

          context.beginPath();
          context.arc(point.x, point.y, particle.radius, 0, Math.PI * 2);
          context.globalAlpha = alpha * (particle.warm ? 1 : 0.82);
          context.fillStyle = particle.warm ? "#efb14f" : "#f0ece2";
          context.fill();
        });

        context.globalAlpha = 1;
      };

      const tick = (_time: number, deltaTime: number) => {
        frameAccumulator += deltaTime;

        if (frameAccumulator < frameInterval) {
          return;
        }

        elapsed += Math.min(frameAccumulator, 50) / 1000;
        frameAccumulator %= frameInterval;
        draw();
      };

      const syncTicker = () => {
        const shouldRun = inView && !document.hidden && motionAllowed;

        if (shouldRun && !tickerAttached) {
          gsap.ticker.add(tick);
          tickerAttached = true;
        } else if (!shouldRun && tickerAttached) {
          gsap.ticker.remove(tick);
          tickerAttached = false;
        }
      };

      const resize = () => {
        const compact = canvas.clientWidth <= 767;
        const pixelRatio = Math.min(
          window.devicePixelRatio || 1,
          compact ? 1.25 : 1.5,
        );

        width = Math.max(1, canvas.clientWidth);
        height = Math.max(1, canvas.clientHeight);
        frameInterval = 1000 / (compact ? 30 : 45);
        canvas.width = Math.round(width * pixelRatio);
        canvas.height = Math.round(height * pixelRatio);
        context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        context.lineCap = "round";
        particles = createParticles(variant, width, height);
        draw();
      };

      const resizeObserver = new ResizeObserver(resize);
      const intersectionObserver = new IntersectionObserver(
        ([entry]) => {
          inView = entry.isIntersecting;
          syncTicker();
        },
        { rootMargin: "160px 0px" },
      );
      const onVisibilityChange = () => syncTicker();
      const onMotionPreferenceChange = (event: MediaQueryListEvent) => {
        motionAllowed = event.matches;
        syncTicker();

        if (!motionAllowed) {
          context.clearRect(0, 0, width, height);
        } else {
          resize();
        }
      };

      resizeObserver.observe(canvas);
      intersectionObserver.observe(canvas);
      document.addEventListener("visibilitychange", onVisibilityChange);
      media.addEventListener("change", onMotionPreferenceChange);
      resize();

      return () => {
        if (tickerAttached) {
          gsap.ticker.remove(tick);
        }
        resizeObserver.disconnect();
        intersectionObserver.disconnect();
        document.removeEventListener("visibilitychange", onVisibilityChange);
        media.removeEventListener("change", onMotionPreferenceChange);
      };
    },
    { dependencies: [variant], revertOnUpdate: true },
  );

  return (
    <canvas
      ref={canvasRef}
      className="particle-flow"
      data-particle-flow={variant}
      aria-hidden="true"
    />
  );
}
