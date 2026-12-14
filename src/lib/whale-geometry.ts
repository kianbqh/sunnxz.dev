// Cross sections of the arched spine, from the rostrum to the caudal peduncle.
// Each station is [x, dorsal height, ventral height, half breadth, lateral bend].
const stations = [
  [-1, .072, .072, 0, -.045],
  [-.98, .101, .026, .067, -.043],
  [-.92, .12, -.015, .11, -.036],
  [-.81, .129, -.066, .14, -.02],
  [-.67, .131, -.138, .163, 0],
  [-.51, .118, -.201, .181, .022],
  [-.33, .094, -.247, .195, .04],
  [-.15, .075, -.27, .19, .05],
  [.025, .065, -.261, .169, .046],
  [.19, .076, -.22, .135, .029],
  [.33, .102, -.149, .104, .005],
  [.46, .14, -.059, .079, -.027],
  [.57, .186, .043, .06, -.054],
  [.66, .238, .139, .043, -.072],
  [.73, .302, .226, .034, -.085],
  [.78, .349, .31, .019, -.091],
];

const { PI, sin, cos, sqrt, floor } = Math;

function station(t: number, column: number) {
  const i = floor(t);
  const u = t - i;
  const a = stations[Math.max(i - 1, 0)][column];
  const b = stations[i][column];
  const c = stations[i + 1][column];
  const d = stations[Math.min(i + 2, stations.length - 1)][column];
  return b + .5 * u * (c - a + u * (2*a - 5*b + 4*c - d + u * (3*(b - c) + d - a)));
}

/**
 * Interleaved x, y, z, luminance, gold mix. +Y points up, +Z faces the viewer.
 * Only the eyes have a gold mix of 1, so the renderer can hide the far eye
 * while still letting light shine through the rest of the point cloud.
 */
export function createWhale(count: number): Float32Array {
  const points = new Float32Array(count * 5);
  // Seeded and interleaved so smaller point budgets preserve anatomical detail.
  let seed = 19423;
  const random = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  let cursor = 0;
  const emit = (x: number, y: number, z: number, light: number, warm: number) => {
    points[cursor++] = x;
    points[cursor++] = y;
    points[cursor++] = z;
    points[cursor++] = Math.min(1, light);
    points[cursor++] = Math.min(1, warm);
  };
  for (let i = 0; i < count; i++) {
    const part = random();
    const side = random() > .5 ? 1 : -1;
    const spark = random() ** 3;
    const u = random();
    const v = random();
    const theta = v * 2 * PI;

    if (part < .72) {
      const pleat = part < .103;
      const mouth = !pleat && part < .118;
      const eye = part >= .118 && part < .12;
      let t: number;
      if (pleat) t = .36 + u * 8.93;
      else if (mouth) t = .16 + 4.99 * u;
      else if (eye) t = 5.13 + .091 * cos(theta);
      else t = u ** .88 * (random() < .47 ? 10 : 15);
      const x = station(t, 0);
      const top = station(t, 1);
      const bottom = station(t, 2);
      const radius = station(t, 3);
      const bend = station(t, 4);
      // The mandible curves down below the eye, then joins the grooves of the throat.
      const jaw = .43 + .33 * sin(Math.min(1, t / 5.3) * PI) - .17 * t / 5;
      let a = PI * (v - .5);
      if (pleat) {
        const f = (floor(9*v) + .5) / 9;
        a = -PI/2 + f * (PI/2 + jaw - .13) * (1 - .55 * (t / 9.3) ** 2);
        a += .011 * (random() - .5);
      } else if (mouth) {
        a = jaw + .065 * (random() - .5);
      } else if (eye) {
        a = .365 + .055*sin(theta) + .008*cos(theta) + .021*(random() - .5);
      } else {
        // Thin ribbons of stars follow the length of the animal.
        if (v > .39 && random() < .55) {
          a = Math.round(a * 9) / 9 + .02 * random() + .058*sin(8*x + 3*a);
        }
        if (t < 5.1 && Math.abs(a - jaw) < .074) a += a > jaw ? .074 : -.074;
      }
      const y = (top + bottom + (top - bottom)*sin(a)) / 2;
      const z = bend + side * radius * cos(a);
      if (eye) {
        emit(x, y, z + side*.004, .78 + .37*spark, 1);
      } else if (pleat || mouth) {
        emit(x, y, z + side*.002, .56 + .41*spark, .64 + .33*random());
      } else {
        const rim = Math.abs(sin(a)) ** 8;
        const flecks = (.5 + .5*sin(24*x + 7*a + 2*sin(6*x - 4*a))) ** 4;
        const light = (.17 + .47*spark + .21*rim + .21*flecks) * Math.min(1, .42 + t*.63);
        const nodules = t < 4.5 && a > jaw && v < .94 ? .009 * Math.max(0, cos(62*x)) ** 6 : 0;
        emit(x, y + nodules, z, light, a < -.68 ? .64 : a > 1.44 ? .53 : .05*random());
      }
    } else if (part < .871) {
      // Forward and aft strokes. A rounded hydrofoil section narrows at either end.
      const forward = side < 0;
      const chord = (.032 + .053 * sin(PI * u ** .72)) * (1 - u) ** .35;
      const lobes = 1 + .088 * cos(55*u);
      const edge = cos(theta) * chord * lobes;
      const x = forward ? -.307 - .22*u - .225*u*u : -.314 + .429*u + .166*u*u;
      const y = -.094 - .495*u + .111*u*u + .047*sin(PI * u * 1.75);
      const z = .04 + side*(.17 + .49*u - .074*u*u + .47*chord*sin(theta));
      emit(x + edge, y + (forward ? -.63 : .55)*edge, z,
        .29 + .48*spark + .22*cos(theta)**8, .08 + .71*u*u);
    } else if (part < .891) {
      // Low dorsal hump with a swept-back tip.
      const x = .172 + .25*u + .094*(1-u)*cos(theta);
      const y = .061 + .128*u*u + .048*sin(PI*u);
      const z = .033 - .036*u + .032*(1-u)*sin(theta);
      emit(x, y, z, .27 + .48*spark + .22*u, .16 + .64*u*u);
    } else {
      // Paired flukes twist across the spine, with a notch and scalloped trailing edge.
      const chord = (.077 + .073*sin(PI*sqrt(u))) * (1-u) ** .54;
      const trailing = .017 * (1-u) * (1 - Math.exp(-29*u)) + .003*sin(40*u);
      const edge = chord*cos(theta) + trailing;
      const x = .713 + .249*u*side + .034*u*u + (.61-.52*u)*edge;
      const y = .271 + .067*u*side + .237*u*u + .79*edge;
      const z = -.081 + side*.32*u + .17*chord*sin(theta) - .18*edge*side*sin(PI*u);
      emit(x, y, z, .32 + .4*spark + .26*cos(theta)**8, .21 + .63*u + .11*cos(theta));
    }
  }
  return points;
}
