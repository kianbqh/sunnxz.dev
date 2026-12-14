const { sin, cos, sqrt, PI, abs, floor } = Math;

/** The flying wing of Starfall Circuit. Coordinates are span, nose and
 * height in the ship's frame before projecting the banked launch pose. */
export function createShip(count: number, variant: number): Float32Array {
  const points = new Float32Array(count * 5);
  let seed = 724371;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let k = 0;
  function emit(x: number, y: number, z: number, light: number, gold: number) {
    points[k++] = x;
    points[k++] = y;
    points[k++] = z;
    points[k++] = Math.min(1, light);
    points[k++] = gold;
  }
  function ship(span: number, nose: number, rise: number, light: number, gold: number) {
    const z = .421*span - .856*nose + .295*rise;
    emit(.055 + .858*span + .27*nose - .43*rise,
      .022 + .292*span + .436*nose + .848*rise,
      z, light * (1 + 1.5*Math.max(0,-z)), gold);
  }

  // All modes consume the same samples in the same order. The hull stays
  // attached while the two engine wakes expand into a wave of light.
  for (let i = 0; i < count; i++) {
    const part = random(), u = random(), v = random(), a = random(), b = random();
    const side = random() < .5 ? -1 : 1;
    const spark = random() ** 4;
    if (part < .398) {
      // Tapered airfoil, a rising winglet and gold seam on each leading edge.
      const t = u ** 1.28;
      const leading = part < .039;
      const seam = part >= .039 && part < .08;
      const chord = leading ? 1 - v*.009 : seam ? floor(v*5)*.25 + .006*(a-.5) : v;
      const length = (.72-.28*t)*sqrt(1-t)*(1-.7*t);
      const nose = -.225 + .092*sin(PI*t) - .014*t + length*chord;
      const span = side*(.126 + .78*t);
      const foil = (a > .26 ? 1 : -.55) * (.074-.052*t) * sqrt(Math.max(0, chord*(1-chord)*4));
      const rise = .006 + .108*t**12 + foil;
      const light = leading ? .82 : seam ? .59 : (.13 + .5*spark + .13*chord)*(a > .26 ? 1 : .43);
      const gold = leading ? .67 : seam && chord < .02 ? .3 : chord > .8 && t > .4 ? .21 : .02;
      ship(span, nose, rise, light, gold);
    } else if (part < .618) {
      // Elliptical fuselage sections close up toward the canopy at the nose.
      const edge = part < .43;
      const joint = part >= .43 && part < .455;
      const t = edge ? .003*u : u;
      const angle = (joint ? floor(v*7)/14 + .001*b : v)*2*PI;
      const r = sqrt(1 - t**3);
      const span = (.226 - .095*t)*r*cos(angle);
      const rise = (.081+.022*sin(PI*t))*r*sin(angle);
      const canopy = t > .53 && t < .93 && abs(span) < .08*sin(PI*(t-.53)/.4) && rise > .01;
      const rim = canopy && (t > .89 || t < .56);
      const light = edge || rim ? .52 : canopy ? .07 : joint ? .65 : .17 + .52*spark;
      ship(span, -.235 + .91*t, rise + (canopy ? .011 : 0), light, rim ? .78 : .025);
    } else if (part < .697) {
      // Swept orange vertical stabilizer with a narrow cap and dark panel gaps.
      const t = u ** 1.4;
      const width = .276*(1-t) + .051;
      const trim = part < .638;
      const nose = -.192 - .014*t + width*(trim ? (v < .5 ? 0 : 1) : v);
      ship(side*(.006+.012*(1-t)), nose, .073 + .206*t,
        trim ? .49 : .16 + .27*spark, .98);
    } else if (part < .749) {
      // Recessed twin engine ports.
      ship(side*(.03+.124*u), -.248-.008*a, .015*(v-.5)*sin(PI*u),
        .45 + .35*spark, .94);
    } else if (variant === 2 && part >= .796) {
      // A pair of shock fronts expanding away from the fuselage.
      const angle = u*2*PI;
      const arc = part < .937;
      const radius = arc ? (part < .895 ? 1 : .81) + (a-.5)*.019 :
        .49 + .56*v;
      const spread = (a-.5) * (arc ? .013 : .075);
      const x = cos(angle)*radius;
      const y = sin(angle)*radius;
      emit(.825*x, .139*x + .364*y + spread, .37*y - .079*x,
        (arc ? .48 : .098) + .48*spark, part < .895 ? .94 : .04);
    } else if (variant === 1 && part > .936) {
      // Ion filaments follow both wings as the core enters overdrive.
      const t = u;
      const ribbon = floor(v*3);
      const wave = .013*sin(44*t + ribbon*2) + .01*sin(118*t) + .012*(a-.5);
      ship(side*(.19 + .68*t), -.18 - .08*ribbon - .39*(1-t)**2 + wave,
        .08*t**6 + wave, .34 + .56*spark, ribbon === 0 ? .98 : .01);
    } else {
      const boost = variant === 1;
      const t = u**1.45;
      const strand = floor(v*14)/13;
      const w = (.087 - .068*t + .05*t**3)*(strand-.5);
      const length = (boost ? .31 : .238) * (.7 + strand*.27);
      const blur = (a-.5)*(.01+.052*t);
      const jet = side*(.097 + w + blur + .008*t*sin(18*t+v));
      const light = (.24 + .52*spark)*(1 - .74*t)*(boost ? 1.36 : .85);
      emit(.055 + .858*jet - .068 - t*length*(boost ? 1.84 : 1.42),
        -.086 + .292*jet - t*length + (b-.5)*.017, .216 + .421*jet + t*length*.82,
        light, boost && strand < .1 ? .01 : .96);
    }
  }
  return points;
}
