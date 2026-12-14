// Meridian from the crown to the chin, with the breadth of each cross-section.
// The fourth coordinate narrows the bridge and lips relative to the cheeks.
const profile = [
  [.136, .412, 0, 0], [.271, .391, .142, 0], [.372, .330, .204, 0],
  [.426, .259, .221, 0], [.455, .182, .224, .009], [.448, .134, .222, .015],
  [.458, .105, .230, .031], [.493, .064, .231, .068], [.535, .024, .228, .109],
  [.526, .004, .226, .095], [.485, -.009, .219, .048], [.473, -.020, .212, .028],
  [.494, -.055, .201, .044], [.471, -.070, .194, .025], [.487, -.086, .190, .040],
  [.465, -.113, .184, .025], [.475, -.153, .174, .018], [.451, -.192, .149, 0],
  [.406, -.204, .116, 0], [.295, -.191, .081, 0], [.139, -.112, .022, 0],
];

// A loose crown with a few free blossoms above and below the swept hair.
const flowers = [
  [.191, .368, .082, .22], [.091, .182, .114, .28],
  [-.066, .29, .148, .14], [-.172, .041, .166, .23],
  [-.395, .197, .147, .12], [-.637, .027, .115, .02],
  [-.521, -.212, .138, .16], [-.296, -.273, .113, .29],
];

const { floor, sin, cos, sqrt, PI } = Math;
function coordinate(t: number, axis: number) {
  const i = floor(t), u = t - i;
  const a = profile[Math.max(i-1, 0)][axis], b = profile[i][axis];
  const c = profile[i+1][axis], d = profile[Math.min(i+2, profile.length-1)][axis];
  return b + .5*u*(c - a + u*(2*a - 5*b + 4*c - d + u*(3*(b-c) + d-a)));
}

/** A single sitter in three illustrative styles. Fixed sampling order lets a
 * renderer carry individual stars between styles without changing the face. */
export function createPortrait(count: number, variant: number): Float32Array {
  const data = new Float32Array(count * 5);
  let seed = 23831;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  let index = 0;
  function point(x: number, y: number, z: number, light: number, gold: number) {
    data[index++] = x;
    data[index++] = y;
    data[index++] = z;
    data[index++] = Math.min(1, light);
    data[index++] = gold;
  }
  for (let i = 0; i < count; i++) {
    const part = random(), u = random(), v = random(), w = random(), p = random();
    const spark = p ** 3;
    const a = PI * 2 * v;
    if (part < .275) {
      // Taper the nose near the midsagittal plane and round the cranium.
      const t = 20 * (part < .085 ? u : u ** 1.6);
      const x = coordinate(t, 0), y = coordinate(t, 1);
      const ridge = coordinate(t, 3);
      const angle = part < .085 ? .075 * (v-.5) : a;
      const z = coordinate(t, 2)*sin(angle);
      const cx = .136 + Math.max(0, t - 15) ** 2 * .003;
      const px = cx + (x-cx-ridge)*cos(angle) + ridge*Math.max(0,cos(angle))**44;
      const rim = part < .085;
      const light = rim ? .40 + .43*spark : (.21 + .44*spark) * (z < 0 ? .54 : 1);
      point(px, y, z, light, rim || variant === 1 ? .82 : .09);
    } else if (part < .343) {
      // Eyelid, lashes, brow, nostril and mouth line sit on the near side.
      const strand = floor(u * 10) / 10;
      const lash = part < .289;
      const k = lash ? strand : u;
      if (part < .315) {
        point(.281 + .134*k + (lash ? .031*v : 0),
          .10 - .025*sin(PI*k) - .009*k + (lash ? (.009+.031*k)*v*v : .013*(w-.5)*sin(PI*k)),
          .154 - .051*k, .45+.5*spark, .98);
      } else if (part < .331) {
        point(.211+.185*u, .16+.038*sin(PI*u)+.004*u+.017*(v-.5)*u, .174-.062*u, .21+.35*spark, .17);
      } else if (part < .335) {
        point(.426+.043*u, .004-.009*sin(PI*u), .066+.007*v, .21+.27*spark, .9);
      } else {
        point(.409+.063*u, -.063-.006*u+.005*sin(PI*u)+.005*v, .094-.067*u, .36+.48*spark, .9);
      }
    } else if (part < .392) {
      // A curved neck flaring into the shoulder line.
      const f = part < .357 ? 0 : part < .367 ? PI : a;
      const rx = .134+.022*(1-u)**4+.248*u**4;
      point(.131-.021*u+rx*cos(f), -.19-.258*u-.018*(1-cos(f))*(1-u), (.125+.184*u**4)*sin(f),
        (.24+.53*spark)*(1-.62*u**3), .56);
    } else if (part < .419) {
      // Two fine rings and a hanging pear-shaped jewel.
      const radius = .035+floor(w*2)*.011;
      if (part < .404) {
        point(.047+radius*cos(a), -.046+radius*sin(a), .234+.011*w, .28+.42*spark, .94);
      } else {
        const r = .028*sin(PI*u**1.9);
        point(.047+r*cos(a), -.082-.115*u, .22+r*sin(a), .18+.49*spark, u<.35 ? .95 : .16);
      }
    } else if (part < .75) {
      // Vary the course of each individual lock, not just the material.
      const band = floor(v*9), depth = band/8;
      const strand = (.004+.018*sin(PI*u)) * (floor(w*7)/3-1);
      const offset = .071*sin(10*u+band*.92) + .022*sin(17*u-band*.38);
      let x = .286 - (1.061+.086*cos(2*band))*u;
      let y = .346 - (.087+.568*depth)*sqrt(u) + offset + strand;
      let z = .091+.174*sin(PI*depth) + .078*sin(8*u+band);
      if (variant === 1) {
        // Gold filigree falls in a fan of vertical chains.
        const reach = .34 + .228 * depth;
        x = .206-reach*sin(Math.min(1,u*1.78)*PI*.5)+strand;
        y = .363-.795*u**1.35+.016*cos(band*.8);
        if (u>.57) {
          x += -.024*u + .004*cos(a);
          if (w>.24) {
            const phase = .016*sin(9*band);
            y = Math.round((y-phase)*40)/40 + phase + .006*sin(a);
          }
        }
        z = .189*cos(depth*PI)+.028*sin(3*u+band);
      } else if (variant === 2) {
        x = .21-.962*u;
        y = .323-(.249+.519*depth)*u+.074*cos(9*u+band*.57)+strand;
      }
      const weight = (.23+.55*spark + (w<.15 ? .22 : 0))*(1-.7*u**6)*(variant===2 ? .28 : 1);
      point(x, y, z, weight, variant===1 || band%3===0 ? .96 : .02);
    } else if (variant === 0) {
      // A crescent and loose trailing stardust.
      if (part < .853) {
        const radius = .098 - .027*u*Math.max(0, -cos(a));
        point(.702 + radius*cos(a), .241 + radius*sin(a), -.21, .21+.34*spark, .95);
      } else {
        point(.173-.983*u, .238-.468*u+.106*sin(7*u)+.247*(v-.5), .61*(w-.5),
          .12+.47*spark, .97*w);
      }
    } else if (variant === 1) {
      // An ornate solar halo of alternating rays behind the sitter.
      const angle = 1.46 + 2.38*floor(v*40)/39;
      const radius = part < .858 ? .518+.023*floor(2*w) : .55 + u*(.189+.063*sin(38*angle));
      const arc = part < .858 ? 1.46+2.38*v : angle;
      point(.076 + radius*cos(arc), -.028+.618*radius*sin(arc), -.29+.021*w,
        .33+.39*spark, .98);
    } else {
      // Five-lobed blossoms trail from the temple along a loose spiral.
      const j = floor(w * flowers.length);
      const [x,y,size,z] = flowers[j];
      const scaled = u < .12 ? .135*sqrt(u/.12) : u>.52 ? .974+.024*p : .22+1.4*u;
      const radius = size * (.65+.35*cos(5*a)) * scaled;
      point(x+radius*cos(a+j), y+radius*sin(a+j), z+radius*.24,
        .33+.56*spark, u<.12 || u>.52 ? .96 : .01);
    }
  }
  return data;
}
