export function starField(width: number, height: number) {
  const sky = new ImageData(width, height);
  const data = sky.data;
  new Uint32Array(data.buffer).fill(0xff000000);
  let seed = 2109;
  function random() {
    seed = Math.imul(seed, 16807) >>> 0;
    return seed / 4294967296;
  }
  // A diffuse band of fine dust along the whale's path.
  for (let i = 0; i < width * height / 82; i++) {
    const u = random();
    const v = i % 3 ? .79 - .6*u + .29*(random()+random()+random()-1.5) : random();
    if (v <= 0 || v >= 1) continue;
    const pos = 4 * (Math.floor(u * width) + Math.floor(v * height) * width);
    const l = 12 + 215 * random() ** 8;
    data[pos] = l * .68;
    data[pos + 1] = l * .87;
    data[pos + 2] = l;
    if (l > 192) {
      for (const o of [pos + 4, pos - 4, pos - width * 4, pos + width * 4]) {
        data[o] = 43;
        data[o + 1] = 60;
        data[o + 2] = 74;
      }
    }
  }
  return sky;
}
