import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assets", "source");
const output = path.join(root, "public", "images");

const jobs = [
  ["hero-system-desktop.png", "hero-system-desktop.webp", 84],
  ["hero-system-mobile.png", "hero-system-mobile.webp", 84, 640],
  ["research-system.png", "research-system.webp", 82],
  ["starfall-circuit.png", "starfall-circuit.webp", 84],
  ["starfall-gameplay.png", "starfall-gameplay.webp", 84],
];

await Promise.all(
  jobs.map(([input, destination, quality, width]) => {
    const image = sharp(path.join(source, input));
    const sized = width
      ? image.resize({ width, withoutEnlargement: true })
      : image;
    return sized
      .webp({ quality, effort: 6, smartSubsample: true })
      .toFile(path.join(output, destination));
  }),
);

await sharp(path.join(source, "hero-system-desktop.png"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(output, "og-system.jpg"));
