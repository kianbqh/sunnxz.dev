// Illustration of two opposing jets. This is geometry for the viewer,
// not an event generator or a prediction from the published models.
export function createJets(count: number, isolated: number) {
  const cloud = new Float32Array(count * 5);
  let seed = 771;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const tau = Math.PI * 2;
  const tracks = Array.from({ length: 170 }, (_, i) => {
    const jet = i < 76;
    return {
      jet,
      angle: jet ? (i % 2 ? Math.PI : 0) + .31 + (rand() - .5) * .28 : rand() * tau,
      depth: (rand() - .5) * (jet ? .43 : .95),
      bend: (rand() - .5) * (jet ? .28 : 6),
      length: jet ? .48 + .39 * rand() : .1 + .36 * rand(),
    };
  });

  for (let i = 0; i < count; i++) {
    const k = i * 5;
    const t = rand() ** .63;
    const spin = tau * rand();
    if (rand() < .16) {
      // Thin circular detector planes either side of the interaction.
      const plane = Math.floor(rand() * 5) - 2;
      const d = plane * .296;
      const radius = .355 + .038 * Math.floor(rand() * 2);
      const u = radius * Math.cos(spin);
      cloud[k] = .95 * d - .31 * u;
      cloud[k + 1] = .31 * d + .72 * u;
      cloud[k + 2] = radius * Math.sin(spin);
      cloud[k + 3] = .08 + .16 * rand();
      continue;
    }
    const track = tracks[Math.floor(rand() * tracks.length)];
    const r = t * track.length;
    const a = track.angle + track.bend * t;
    const jitter = (rand() - .5) * (.004 + t * .018);
    cloud[k] = Math.cos(a) * r + jitter;
    cloud[k + 1] = Math.sin(a) * r + jitter;
    cloud[k + 2] = track.depth * r;
    const light = (.15 + .48 * t + .28 * rand() ** 4) * (track.jet ? 1 : .76);
    cloud[k + 3] = !track.jet && isolated ? 0 : light;
    cloud[k + 4] = track.jet ? .69 + .3 * rand() : .02;
  }
  return cloud;
}
