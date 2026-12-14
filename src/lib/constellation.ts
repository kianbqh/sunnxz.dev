import { starField } from "./star-field";
import { createWhale } from "./whale-geometry";
import { createJets } from "./atlas-jets";
import { createPortrait } from "./atlas-portrait";
import { createShip } from "./atlas-ship";

// The camera, particles and input all live in this single, on-demand render loop.
// Additive screen-space splats work on devices without accelerated WebGL.
const shapes = {
  overview: { sample: createWhale, color: [53, 201, 255] },
  "jet-pt": { sample: createJets, color: [66, 179, 255] },
  psdiffusion: { sample: createPortrait, color: [199, 140, 255] },
  "starfall-circuit": { sample: createShip, color: [88, 194, 255] },
};
export type Shape = keyof typeof shapes;
type Model = { shape: Shape; variant: number };
const clamp = (n: number, low: number, high: number) => Math.max(low, Math.min(n, high));

// Soft light from a few larger stars is baked once for each color.
function flare(color: string) {
  const stamp = document.createElement("canvas");
  stamp.width = stamp.height = 96;
  const brush = stamp.getContext("2d")!;
  const light = brush.createRadialGradient(48, 48, 0, 48, 48, 48);
  light.addColorStop(0, "#ffffff");
  light.addColorStop(.045, color + "bb");
  light.addColorStop(.28, color + "30");
  light.addColorStop(1, color + "00");
  brush.fillStyle = light;
  brush.fillRect(0, 0, 96, 96);
  brush.fillStyle = "#fffcf5";
  brush.fill(new Path2D("M48 26Q49 47 62 48Q49 49 48 70Q47 49 34 48Q47 47 48 26"));
  return stamp;
}

export function mountConstellation(canvas: HTMLCanvasElement, initial: Model, cycle: () => void) {
  const context = canvas.getContext("2d", { alpha: false });
  if (!context) throw new Error("Canvas unavailable");
  const ctx = context;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const count = 52000;
  let { shape, variant } = initial;
  let samples = shapes[shape].sample(count, variant);
  let previous: Float32Array | null = null;
  const lights = [flare("#4dccff"), flare("#ffb354")];
  const highlights = new Float32Array(4 * 128);
  let width = 0;
  let height = 0;
  let scale = 0;
  let pixels: ImageData;
  let background: ImageData;
  let frame = 0;
  let yaw = shape === "overview" ? .05 : 0;
  let pitch = shape === "overview" ? .03 : 0;
  let drag: { id: number; x: number; y: number; yaw: number; pitch: number; start: number; moved: boolean } | undefined;
  let start = performance.now();
  let duration = shape === "overview" ? 2450 : 0;
  let spread = 1;

  function draw(now: number) {
    frame = 0;
    if (!width || !height || document.hidden) return;
    const t = motion.matches || duration === 0 ? 1 : clamp((now - start) / duration, 0, 1);
    if (t === 1) previous = null;
    const whale = shape === "overview";
    const mix = 1 - t*t * (3 - 2*t);
    const scatter = whale ? (1 - t) ** 3 * spread : 0;
    const stroke = whale && t < 1 ? Math.sin(t * Math.PI) : 0;
    const angle = yaw + scatter * .85 + stroke * .18;
    const c = Math.cos(angle), s = Math.sin(angle);
    const cp = Math.cos(pitch), sp = Math.sin(pitch);
    const [r, g, b] = shapes[shape].color;
    const ship = shape === "starfall-circuit";
    const data = pixels.data;
    data.set(background.data);
    let active = 0;

    // Limit particle density as the viewport shrinks. The surface samples
    // are interleaved, so each budget still renders the whole animal.
    const limit = 5 * Math.round(clamp(scale * scale * .151, 6600, samples.length / 5));
    for (let i = 0; i < limit; i += 5) {
      let x = samples[i], y = samples[i + 1], z = samples[i + 2];
      let light = samples[i + 3], gold = samples[i + 4];
      // Within one project the indices correspond to the same features.
      // Only move the parts that the chosen setting actually changed.
      if (previous) {
        x += (previous[i] - x) * mix;
        y += (previous[i + 1] - y) * mix;
        z += (previous[i + 2] - z) * mix;
        light += (previous[i + 3] - light) * mix;
        gold += (previous[i + 4] - gold) * mix;
      }
      if (!light || (whale && gold > .99 && z * c < 0)) continue;

      // A wave travels down the spine. Flukes have the greatest excursion.
      const bend = stroke ? stroke * (.034 + .15 * Math.max(x, 0) ** 2) * Math.sin(10 * t - 3.5 * x) : 0;
      const depth = z * c - x * s;
      const distance = depth * cp - (y + bend) * sp;
      const perspective = scale / (1 - distance * .22);
      const jitter = scatter * (1.6 - light);
      const px = width * .5 + perspective * (x*c + z*s + jitter * Math.sin(i * 57.31));
      const py = height * .51 - perspective * ((y + bend)*cp + depth*sp + jitter * Math.cos(i * 8.31));
      if (px < 1 || px >= width - 2 || py < 1 || py >= height - 2) continue;

      const glow = light * clamp(.84 + distance * 1.45, .35, 1.4);
      if (i % 137 === 0 && glow > .32 && active < highlights.length) {
        highlights[active++] = px;
        highlights[active++] = py;
        highlights[active++] = (i % 3 === 0 ? 1.25 : .64) * (.76 + glow) * (.92 + .34 * stroke * Math.sin(16*t + i));
        highlights[active++] = gold > .44 ? 1 : 0;
      }
      const red = r + (315 - r) * gold;
      const green = g + ((ship ? 90 : 162) - g) * gold;
      const blue = b + ((ship ? 30 : 58) - b) * gold;
      const ix = Math.floor(px), iy = Math.floor(py);
      // A bilinear footprint avoids subpixel flicker when turning slowly.
      const u = px - ix, v = py - iy;
      const offset = (iy * width + ix) * 4;
      for (let k = 0; k < 4; k++) {
        const weight = glow * (.16 + (k & 1 ? u : 1-u) * (k & 2 ? v : 1-v) * 1.65);
        const o = offset + ((k & 1) + (k & 2 ? width : 0)) * 4;
        data[o] += weight * red;
        data[o + 1] += weight * green;
        data[o + 2] += weight * blue;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    ctx.globalCompositeOperation = "lighter";
    for (let i = 0; i < active; i += 4) {
      const size = highlights[i + 2] * scale * (whale ? .08 : .046);
      ctx.drawImage(lights[highlights[i + 3]], highlights[i] - size / 2, highlights[i + 1] - size / 2, size, size);
    }
    if (!canvas.hasAttribute("data-painted")) canvas.setAttribute("data-painted", "");
    if (t === 1) canvas.dataset.painted = shape + "-" + variant;
    if (t < 1) schedule();
  }

  function schedule() {
    if (!frame && !document.hidden) frame = requestAnimationFrame(draw);
  }
  function resize() {
    drag = undefined;
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    const ratio = Math.min(devicePixelRatio, 2, Math.sqrt(1_550_000 / (w * h)));
    width = canvas.width = Math.round(w * ratio);
    height = canvas.height = Math.round(h * ratio);
    // Leave the upper and lower star rows clear on short mobile stages.
    scale = w < 700
      ? Math.min(width * .445, Math.max(width * .35, height * .375), height * .55)
      : Math.min(width * .355, height * .69);
    pixels = new ImageData(width, height);
    background = starField(width, height);
    schedule();
  }
  function resetCamera() {
    yaw = shape === "overview" ? .05 : 0;
    pitch = shape === "overview" ? .03 : 0;
  }
  function activate() {
    if (shape !== "overview") return cycle();
    if (motion.matches) resetCamera();
    start = performance.now();
    duration = motion.matches ? 0 : 1480;
    spread = .8;
    schedule();
  }
  // Pick against the rendered point cloud, excluding the stars baked into the
  // background. A fingertip near an edge still counts as touching the model.
  function touchesModel(x: number, y: number) {
    if (!pixels || !background) return false;
    const rect = canvas.getBoundingClientRect();
    const u = (x - rect.left) * width / rect.width;
    const v = (y - rect.top) * height / rect.height;
    const radius = Math.ceil(16 * width / rect.width);
    let hits = 0;
    for (let j = Math.max(0, Math.floor(v) - radius); j < Math.min(height, v + radius); j++) {
      for (let i = Math.max(0, Math.floor(u) - radius); i < Math.min(width, u + radius); i++) {
        const offset = (j * width + i) * 4;
        if (pixels.data[offset + 1] - background.data[offset + 1] > 32 && ++hits >= 5) return true;
      }
    }
    return false;
  }
  function down(event: PointerEvent) {
    if (!event.isPrimary || event.button !== 0) {
      drag = undefined;
      return;
    }
    canvas.setPointerCapture(event.pointerId);
    drag = { id: event.pointerId, x: event.clientX, y: event.clientY, yaw, pitch, start: event.timeStamp, moved: false };
  }
  function move(event: PointerEvent) {
    if (!drag || event.pointerId !== drag.id) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 3) return;
    drag.moved = true;
    duration = 0;
    yaw = drag.yaw + dx * 5 / canvas.clientWidth;
    pitch = clamp(drag.pitch - dy * 3 / canvas.clientHeight, -1.15, 1.15);
    schedule();
  }
  function up(event: PointerEvent) {
    if (drag?.id !== event.pointerId) return;
    const tap = event.type === "pointerup" && !drag.moved && event.timeStamp - drag.start < 500
      && Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 3;
    drag = undefined;
    if (tap && (event.pointerType === "mouse" || touchesModel(event.clientX, event.clientY))) activate();
  }
  function key(event: KeyboardEvent) {
    if (event.altKey || event.metaKey || event.ctrlKey) return;
    switch (event.key) {
      case "ArrowLeft": yaw -= .17; break;
      case "ArrowRight": yaw += .17; break;
      case "ArrowUp": pitch = Math.min(1.15, pitch + .14); break;
      case "ArrowDown": pitch = Math.max(-1.15, pitch - .14); break;
      case "Home": resetCamera(); break;
      case "Enter": case " ": event.preventDefault(); activate(); return;
      default: return;
    }
    event.preventDefault();
    duration = 0;
    schedule();
  }

  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("lostpointercapture", up);
  canvas.addEventListener("keydown", key);
  motion.addEventListener("change", schedule);
  document.addEventListener("visibilitychange", schedule);
  return {
    select(next: Model) {
      if (shape === next.shape && variant === next.variant) return;
      drag = undefined;
      if (shape !== next.shape) {
        yaw = next.shape === "overview" ? .05 : 0;
        pitch = next.shape === "overview" ? .03 : 0;
      }
      previous = shape === next.shape && !motion.matches ? samples : null;
      shape = next.shape;
      variant = next.variant;
      samples = shapes[shape].sample(count, variant);
      duration = previous ? (shape === "starfall-circuit" ? 365 : 540) : 0;
      start = performance.now();
      schedule();
    },
    destroy() {
      observer.disconnect();
      cancelAnimationFrame(frame);
      canvas.removeEventListener("pointerdown", down);
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerup", up);
      canvas.removeEventListener("pointercancel", up);
      canvas.removeEventListener("lostpointercapture", up);
      canvas.removeEventListener("keydown", key);
      motion.removeEventListener("change", schedule);
      document.removeEventListener("visibilitychange", schedule);
    },
  };
}
