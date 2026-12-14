import path from "node:path";
import { fileURLToPath } from "node:url";

import sharp from "sharp";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = path.join(root, "assets", "source");
const output = path.join(root, "public", "images");

const jobs = [
  ["whale-dusk.png", "coast-day.webp", 89],
  ["whale-moon.png", "coast-night.webp", 89],
  ["whale-dusk-mobile.png", "coast-day-mobile.webp", 85, 840],
  ["whale-moon-mobile.png", "coast-night-mobile.webp", 85, 840],
  ["coast-day.png", "la-jolla-day.webp", 84, 1250],
  ["coast-night.png", "la-jolla-night.webp", 84, 1250],
  ["pier-sunset.png", "pier-sunset.webp", 85],
  ["jet-pt.png", "jet-pt.webp", 83, 1080],
  ["psdiffusion.png", "psdiffusion.webp", 83, 1080],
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

await sharp(path.join(source, "whale-dusk.png"))
  .resize(1200, 630, { fit: "cover", position: "centre" })
  .jpeg({ quality: 88, mozjpeg: true })
  .toFile(path.join(output, "og-coast.jpg"));
