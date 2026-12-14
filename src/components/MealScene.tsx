import { useId } from "react";

import { atlasEn, atlasZh } from "@/content/atlas";
import styles from "./MealScene.module.css";

// A schematic plate, using the four classes from the capstone example.
// The original segmentation is available in the Nutri-flow project section.
const foods = [
  { color: "#ffae77", point: [262, 168], elbow: [162, 95], end: 47 },
  { color: "#ff8d87", point: [513, 269], elbow: [626, 349], end: 741 },
  { color: "#65efc3", point: [523, 169], elbow: [618, 95], end: 733 },
  { color: "#ffdb7c", point: [295, 306], elbow: [154, 349], end: 39 },
];

// Use a repeating field of pinpricks instead of one SVG node per grain.
function stipple(count: number, size: number) {
  let seed = 2257;
  function random() {
    seed = Math.imul(seed, 16807) >>> 0;
    return seed / 4294967296;
  }
  return Array.from({ length: count }, () =>
    "M" + (random() * 91).toFixed(1) + " " + (random() * 81).toFixed(1) + "h" + size,
  ).join("");
}
const grains = stipple(510, .15);
const glints = stipple(58, .22);
const cut = "M191 226C177 199 206 167 238 144C287 109 371 89 426 115C465 132 489 171 453 195C432 211 392 210 356 233C319 257 275 276 232 261Q202 254 191 226Z";

function Steak({ id }: { id: string }) {
  return (
    <g stroke="currentColor" strokeLinejoin="round">
      <path d="M187 212L189 244C193 272 219 288 257 290C322 295 356 243 409 236C458 227 474 215 471 163Z"
        fill="#4b2c32" strokeWidth="2" />
      <path d="M192 242Q210 274 257 275C307 277 343 247 371 233S455 218 465 193"
        fill="none" strokeWidth="6" strokeDasharray=".2 4" opacity=".66" />
      <path d="M201 263C243 300 303 280 340 255S385 240 438 220" fill="none" opacity=".7" />
      <path d={cut} strokeWidth="2.3" fill={`url(#${id}sear)`} />
      <path d={cut} strokeWidth="1.6" stroke="#ffdfb0" fill={`url(#${id}grain)`} />
      <path d="M198 213C210 248 237 261 274 256C315 251 354 211 393 207S461 189 462 174
               M230 162Q305 103 376 114M398 116Q435 124 447 146"
        fill="none" stroke="#ffcf96" strokeWidth="3.5" />
      <path d="M229 172Q266 190 314 241M262 143Q309 171 351 221M304 126Q354 159 392 202M351 119Q397 141 433 191
               M216 223Q251 179 349 121M244 243Q311 181 394 127M290 249Q343 197 433 147"
        fill="none" stroke="#331e2c" strokeWidth="8" />
      <path d="M219 201Q242 167 276 158L296 159Q323 158 342 133M320 226Q354 194 396 193L410 180Q432 184 446 161"
        strokeWidth="1.6" fill="none" strokeDasharray="1 3" />
      <path d="M214 216Q274 158 345 123M244 238Q309 177 394 123M294 242Q362 180 428 146
               M226 175Q280 211 311 244M261 148Q314 185 348 225M305 132Q350 160 388 203M350 123Q395 148 429 194"
        fill="none" stroke="#ffd2a1" strokeWidth="1.5" strokeDasharray="3 4 1 2" />
    </g>
  );
}

function Tomato({ id }: { id: string }) {
  return (
    <g stroke="currentColor">
      {["translate(514 251) rotate(14)", "translate(430 284) rotate(-16)"].map((transform) => (
        <g key={transform} transform={transform}>
          <ellipse cy="10" rx="66" ry="43" fill="#612535" strokeWidth="2" />
          <g transform="scale(1 .65)">
            <circle r="66" fill={`url(#${id}pulp)`} strokeWidth="3" stroke="#ffae8f" />
            <circle r="58" strokeWidth="3" fill={`url(#${id}grain)`} />
            {[0, 120, 240].map((angle) => (
              <g key={angle} transform={`rotate(${angle})`}>
                <path d="M-36 -34Q0 -62 36 -34C46 -20 25 -12 11 -19Q0 -23 -11 -19C-25 -12 -46 -20 -36 -34Z"
                  fill="#711f37" stroke="#ff987a" strokeWidth="2" />
                {[-43,-22,0,22,43].map((a) => (
                  <ellipse key={a} transform={`rotate(${a})`} cy="-34" rx="2.7" ry="5" fill="#ffe6ac" />
                ))}
              </g>
            ))}
            <circle r="8" fill="#ffbc92" />
          </g>
        </g>
      ))}
    </g>
  );
}

function Cilantro({ id }: { id: string }) {
  const leaf = "M0 0C-17 -2 -36 -16 -29 -23L-21 -22C-36 -35 -27 -43 -18 -38C-24 -55 -17 -61 -9 -54Q-4 -77 6 -58C21 -69 24 -51 17 -43C33 -51 34 -31 23 -24C44 -30 29 -6 0 0Z";
  return (
    <g stroke="currentColor" strokeWidth="2">
      <path d="M448 226Q488 201 499 167M461 219Q513 188 535 191M465 216L509 208" strokeWidth="3" fill="none" />
      {["translate(495 186) rotate(6)", "translate(512 188) rotate(39) scale(.9)",
        "translate(528 198) rotate(76) scale(.92)", "translate(482 208) rotate(19) scale(.72)",
        "translate(506 210) rotate(68) scale(.76)"].map((t) => (
        <g transform={t} key={t}>
          <path d={leaf} fill="#0d6055" />
          <path d={leaf} fill={`url(#${id}grain)`} />
          <path d="M0 0V-52M0 -11L-19 -25M0 -17L24 -35M0 -24L-15 -44M0 -34L13 -51" fill="none" strokeWidth="1.4" />
        </g>
      ))}
    </g>
  );
}

function Ginger({ id }: { id: string }) {
  const slice = "M-32 1C-30 -14 -10 -17 4 -16C25 -13 39 -8 30 6C20 21 -34 26 -32 1Z";
  return (
    <g stroke="currentColor" strokeWidth="1.8">
      {["translate(277 308) rotate(-14)", "translate(311 315) rotate(18)", "translate(336 294) rotate(-23)"].map((t) => (
        <g key={t} transform={t}>
          <path d={slice} fill="#725432" transform="translate(0 7)" />
          <path d={slice} fill="#ab7d3e" />
          <path d={slice} fill={`url(#${id}grain)`} />
          <path d="M-25 2Q-18 14 13 10T23 -6M-17 -6Q-4 -10 14 -5" fill="none" />
        </g>
      ))}
    </g>
  );
}

const layers = [Steak, Tomato, Cilantro, Ginger];

export function MealScene({ variant, zh, onSelect }: {
  variant: number;
  zh: boolean;
  onSelect: (index: number) => void;
}) {
  const id = useId();
  const labels = (zh ? atlasZh : atlasEn)["nutri-flow"].controls;
  return (
    <svg className={styles.meal} viewBox="0 0 780 444" role="img"
      aria-label={zh ? "Nutri-flow 食物分割示意，牛排、番茄、香菜和生姜" : "Nutri-flow illustration with steak, tomato, cilantro and ginger"}
      strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <pattern id={id+"grain"} patternUnits="userSpaceOnUse" width="91" height="81" stroke="#fffcdb">
          <path d={grains} opacity=".44" strokeWidth="1.15" />
          <path d={glints} opacity=".9" strokeWidth="1.85" />
        </pattern>
        <radialGradient id={id+"sear"} cx=".4" cy=".45" r=".65">
          <stop stopColor="#ad5538" /><stop offset="1" stopColor="#472132" />
        </radialGradient>
        <radialGradient id={id+"pulp"}>
          <stop stopColor="#fb7856" /><stop offset="1" stopColor="#be3040" />
        </radialGradient>
        <radialGradient id={id+"glass"}>
          <stop stopColor="#061624" /><stop offset=".73" stopColor="#0c263d" />
          <stop offset=".89" stopColor="#154665" /><stop offset=".97" stopColor="#0e314e" />
          <stop offset="1" stopColor="#317198" />
        </radialGradient>
        <linearGradient id={id+"edge"} x2="1" y2=".4">
          <stop stopColor="#b9f6ff" /><stop offset=".36" stopColor="#377ea2" />
          <stop offset=".65" stopColor="#7ccefa" /><stop offset="1" stopColor="#defaff" />
        </linearGradient>
        <path id={id+"spark"} d="M0 -10Q1 0 8 0Q0 1 0 10Q-1 0 -8 0Q0 -1 0 -10" />
      </defs>
      <g className={styles.plate} fill="none" stroke={`url(#${id}edge)`}>
        <path d="M104 222Q145 403 390 408Q646 400 676 222" fill="#0b273f" strokeWidth="2"/>
        <ellipse cx="390" cy="224" rx="286" ry="165" fill={`url(#${id}glass)`} strokeWidth="2.7" />
        <ellipse cx="390" cy="224" rx="275" ry="157" strokeWidth="3" strokeDasharray=".2 5" />
        <ellipse cx="390" cy="224" rx="265" ry="150" />
        <ellipse cx="390" cy="224" rx="239" ry="136" strokeWidth="1.4" opacity=".6" />
        <ellipse cx="390" cy="224" rx="227" ry="128" strokeDasharray="1 4" opacity=".5" />
        <ellipse cx="390" cy="224" rx="300" ry="175" strokeDasharray="1 8" strokeWidth="1.7" opacity=".58" />
        <path d="M114 182Q140 122 247 82M591 342Q628 322 651 292" stroke="#daf9ff" strokeWidth="2.6" />
      </g>
      <g fill="#dcfaff" className={styles.glints}>
        {[[174,116],[646,298],[414,61],[114,233],[625,148],[298,368],[357,390],[529,322]].map(([x,y]) => (
          <use key={x} href={"#"+id+"spark"} x={x} y={y} />
        ))}
      </g>
      {layers.map((Food, i) => {
        const { color, point: [x,y], elbow: [bend,top], end } = foods[i];
        const active = variant === i + 1;
        return (
          <g key={color} className={styles.ingredient} color={color} data-active={active}
            data-dim={variant !== 0 && !active} data-food={i+1} onClick={() => onSelect(active ? 0 : i+1)}>
            <g className={styles.serving}><Food id={id} /></g>
            <g className={styles.legend}>
              <path d={`M${x} ${y} L${bend} ${top} H${end}`} stroke="#041725" strokeWidth="5" fill="none" />
              <path d={`M${x} ${y} L${bend} ${top} H${end}`} stroke="currentColor" strokeWidth="1.8" fill="none" />
              <circle cx={x} cy={y} r="7" fill="#0b1828" stroke="currentColor" strokeWidth="2" />
              <circle cx={x} cy={y} r="3" fill="#fff" />
              <text x={(bend+end)/2} y={top-12} textAnchor="middle" fill="currentColor">{labels[i+1]}</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
}
