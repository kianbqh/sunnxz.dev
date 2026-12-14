import styles from "./DigitComparison.module.css";

// Each strip in the original figure is 456 × 84, with six 76px columns.
// Inset the viewport by two pixels to keep the white page out of the frame.
const samples = [
  { x: 52, y: 250, fd: "20.65", zh: "对照组", en: "Baseline" },
  { x: 560, y: 250, fd: "54.19", zh: "目标偏移", en: "Biased" },
  { x: 52, y: 448, fd: "53.10", zh: "亮度匹配", en: "Brightness" },
  { x: 560, y: 448, fd: "20.73", zh: "逐步校正", en: "Corrected" },
];

export function DigitComparison({ variant, zh }: { variant: number; zh: boolean }) {
  return (
    <div className={styles.comparison}>
      {[samples[0], samples[1 + variant]].map((row) => (
        <figure key={row.fd}>
          <figcaption>
            <span>{zh ? row.zh : row.en}</span>
            <b>FD {row.fd}</b>
          </figcaption>
          <svg viewBox="0 0 452 80" role="img"
            aria-label={zh
              ? "同一种子生成的六个手写数字样本，框出第六个样本以便对比"
              : "Six handwritten samples from the same seed. The sixth is highlighted for comparison."}>
            <image href="/images/ddpm-offset.png" width="1080" height="570" x={-row.x - 2} y={-row.y - 2} />
            <rect x="380" y="2" width="70" height="76" rx="10" fill="currentColor" fillOpacity=".07" />
            <path className={styles.focus} d="M380 20V12Q380 2 390 2H399 M431 2H440Q450 2 450 12V20
              M450 60V68Q450 78 440 78H431 M399 78H390Q380 78 380 68V60"
              stroke="currentColor" fill="none" strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        </figure>
      ))}
    </div>
  );
}
