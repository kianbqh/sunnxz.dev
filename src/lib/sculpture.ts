// Sample tubes around closed parametric curves. Each point has a surface
// normal, so light and occlusion follow the object as the visitor turns it.
const turn = Math.PI * 2;
type Vector = [number, number, number];

function spine(t: number, shape: number): Vector {
  const { sin, cos } = Math;
  if (shape === 1) {
    const r = 2.12 + 0.76 * cos(5 * t);
    return [r * sin(2 * t), r * cos(2 * t), 0.9 * sin(5 * t)];
  }
  if (shape === 2) {
    return [2.7 * sin(t), 1.58 * sin(2 * t), 1.2 * cos(t)];
  }
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -1.27 * sin(3 * t)];
}

function unit(x: number, y: number, z: number): Vector {
  const r = Math.hypot(x, y, z);
  return [x / r, y / r, z / r];
}

export function sample(shape: number) {
  const rows = [530, 560, 420][shape];
  const cols = 100;
  const cloud = new Float32Array(rows * cols * 7);
  let seed = 709;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < rows; i++) {
    const t = (turn * i) / rows;
    const [x, y, z] = spine(t, shape);
    const [x1, y1, z1] = spine(t + 0.001, shape);
    const [tx, ty, tz] = unit(x1 - x, y1 - y, z1 - z);
    const [bx, by] = unit(-ty, tx, 0);
    const radius = [0.76, 0.56, 0.81][shape] * (1 + 0.12 * Math.sin(3 * t + 1.4));
    for (let j = 0; j < cols; j++) {
      const a = (turn * j) / cols + 2 * t;
      const s = Math.sin(a);
      const c = Math.cos(a);
      const nx = bx * c - tz * by * s;
      const ny = by * c + tz * bx * s;
      const nz = (tx * by - ty * bx) * s;
      const stray = random() < 0.073;
      const r = radius * (stray ? 1 + random() ** 2 * 0.85 : 1 + Math.sin(7 * a + 4 * t) * 0.033);
      cloud.set([x + nx * r, y + ny * r, z + nz * r, nx, ny, nz,
        stray ? -random() : 0.74 + 0.26 * random()], (i * cols + j) * 7);
    }
  }
  return cloud;
}

const tones = ["#091348", "#0e208a", "#142fb8", "#143cdd", "#2051f6", "#3672ff", "#498bff", "#5ca9ff", "#6fc6ff", "#91dcff"];

export function render(ctx: CanvasRenderingContext2D, points: Float32Array, yaw: number, pitch: number, roll: number) {
  const { width, height } = ctx.canvas;
  const scale = Math.min(width / 8.9, height / 8.35);
  const ca = Math.cos(yaw), sa = Math.sin(yaw);
  const cb = Math.cos(pitch), sb = Math.sin(pitch);
  const cc = Math.cos(roll), sc = Math.sin(roll);
  ctx.clearRect(0, 0, width, height);
  // A thin layer of back-facing points keeps the silhouette legible.
  for (let layer = 0; layer < 3; layer++) {
    for (let i = 0; i < points.length; i += 7) {
      const x = points[i], y = points[i + 1], z = points[i + 2];
      const d = ca * z - sa * x;
      const depth = sb * y + cb * d;
      const strength = points[i + 6];
      if ((strength < 0 ? 0 : depth < 0 ? 1 : 2) !== layer) continue;
      const nx = points[i + 3], ny = points[i + 4], nz = points[i + 5];
      const normal = ca * nz - sa * nx;
      const facing = sb * ny + cb * normal;
      if (facing < -0.22 && strength > 0) continue;
      const light = -0.38 * (ca * nx + sa * nz) - 0.6 * (cb * ny - sb * normal) + 0.48 * facing;
      const ink = Math.max(0, Math.min(9, Math.floor(2.25 + light * 4.15 + depth * 1.14)));
      const k = scale * (1 + depth * 0.047);
      const u = ca * x + sa * z, v = cb * y - sb * d;
      const r = strength < 0 ? (0.012 + 0.021 * -strength) * k : (0.043 + 0.006 * facing) * strength * k;
      ctx.fillStyle = tones[ink];
      ctx.globalAlpha = strength < 0 ? 0.42 : Math.min(1, 0.71 + facing * 0.36);
      ctx.fillRect(width / 2 + k * (cc * u - sc * v) - r / 2, height / 2 + k * (sc * u + cc * v) - r / 2, r, r);
    }
  }
  ctx.globalAlpha = 1;
}
