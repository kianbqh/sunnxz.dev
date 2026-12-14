import { useId, type CSSProperties } from "react";
import styles from "./QueueScene.module.css";

const lanes = [72, 136, 200];
const columns = 7;
const total = columns * lanes.length;
const gold = "#ffb36a";

/** A schematic of the outage drill. The repeat is highlighted separately,
 * not assigned a particular Kafka offset or arrival time. */
export function QueueScene({ variant, zh }: { variant: number; zh: boolean }) {
  const id = useId();
  const live = variant === 1;
  const queue = zh ? (live ? "20 份案件" : "21 条消息") : (live ? "20 cases" : "21 queued");
  const status = zh ? (live ? "已恢复" : "已停机") : (live ? "Online" : "Offline");
  const extra = zh ? (live ? "去重 1 条" : "其中 1 条重复") : "1 duplicate";
  const summary = zh
    ? `数据库${status}，${queue}，${extra}`
    : live ? "Database online. 20 cases created, one duplicate ignored."
      : "Database offline. 21 queued messages, including one duplicate.";
  const accent = live ? "#77ffe0" : gold;

  return (
    <div className={styles.frame} data-live={live}>
      <svg viewBox="0 0 674 280" role="img" aria-label={summary}
        fill="none" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <radialGradient id={id+"-halo"}>
            <stop stopColor={accent} stopOpacity=".36" />
            <stop offset="1" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id={id+"-steel"}>
            <stop stopColor="#174261" />
            <stop offset=".33" stopColor="#112a43" />
            <stop offset=".76" stopColor="#091d31" />
            <stop offset="1" stopColor="#205074" />
          </linearGradient>
          <linearGradient id={id+"-plate"} x2="0" y2="1">
            <stop stopColor="#0c2745" />
            <stop offset="1" stopColor="#305976" />
          </linearGradient>
        </defs>
        <g textAnchor="middle" className={styles.labels}>
          <text x="196" y="31" fill="#e1f4ff">{queue}</text>
          <text x="564" y="31" fill={accent}>{status}</text>
          <text x="196" y="265" fill={gold}>{extra}</text>
        </g>

        {/* Three rows of seven, with a single amber repeat. */}
        <g key={variant}>
          {lanes.map((y) => (
            <g key={y}>
              <path d={`M10 ${y}H385`} stroke="#6acdf4" strokeOpacity=".3" strokeDasharray="2 5" />
              <path className={styles.bus} stroke={live ? accent : "#6695b6"} strokeWidth="2.2"
                d={`M386 ${y}h19c36 0 32 ${(136-y)/2} 72 ${(136-y)/2}h29`} />
            </g>
          ))}
          {Array.from({ length: total }, (_, i) => {
            const col = i % columns;
            const row = Math.floor(i / columns);
            const duplicate = i === total - 1;
            const color = duplicate ? gold : live ? "#77ffe0" : "#9bdfff";
            const lag = (columns - 1 - col)*77 + row*28;
            return (
              <g key={i} transform={`translate(${31 + col*55} ${lanes[row]})`}
                style={{ "--lag": lag + "ms" } as CSSProperties} color={color}>
                <g className={styles.envelope} stroke={duplicate ? gold : "#7acdf5"} strokeWidth="2.2">
                  <rect x="-20" y="-15" width="40" height="30" rx="4.8"
                    fill={duplicate ? "#46281b" : "#0f3454"} />
                  <path d="M-18 -11L-3 0Q0 2 3 0L18 -11M-18 12L-6 -1M18 12L6 -1" />
                </g>
                {live && (
                  <g className={styles.result} stroke="currentColor">
                    <circle r="18" strokeWidth="1.8" strokeDasharray={duplicate ? "4 4" : undefined}
                      fill={duplicate ? "#412620" : "#073736"} />
                    <path strokeWidth="3.5" pathLength="1" d={duplicate ? "M-7 0H7" : "M-9 0L-3 6L9 -7"} />
                  </g>
                )}
              </g>
            );
          })}
        </g>
        <path d="M361 223V234Q361 256 339 256H314" stroke={gold} opacity=".7" strokeWidth="1.7" />
        <circle cx="314" cy="256" r="2.8" fill={gold} />

        {/* The store only accepts messages once PostgreSQL has recovered. */}
        <g transform="translate(564 136)">
          <circle r="109" fill={`url(#${id}-halo)`} />
          <circle r="91" stroke={accent} opacity=".5" strokeDasharray="1 6" strokeWidth="2.5" />
          <circle r="82" stroke={accent} opacity=".32" />
          <path d="M-55 -36V39a55 17 0 0 0 110 0V-36" fill={`url(#${id}-steel)`}
            stroke="#9ad5ed" strokeWidth="2.4" />
          <ellipse cy="-36" rx="55" ry="17" fill={`url(#${id}-plate)`} stroke="#c3eaff" strokeWidth="2.4" />
          <ellipse cy="-36" rx="39" ry="9" stroke="#afdaef" strokeOpacity=".5" />
          {[-13, 12, 36].map((y) => (
            <g key={y} transform={`translate(0 ${y})`}>
              <path d="M-55 0a55 17 0 0 0 110 0" stroke="#92cce5" strokeWidth="1.8" />
              <circle cx="-40" cy="-1" r="3.1" fill={accent} />
              <circle cx="-30" cy="1.8" r="2.5" fill="#7ba9c4" />
            </g>
          ))}
          <g transform="translate(40 32)" className={styles.badge}>
            <circle r="27" fill="#071a2e" stroke={accent} strokeWidth="3" />
            <path d={live ? "M-12 0L-4 9L13 -10" : "M-6 -9V9M6 -9V9"} stroke={accent} strokeWidth="6" />
          </g>
        </g>
      </svg>
    </div>
  );
}
