"use client";

import { useId, useState } from "react";

import styles from "./Drill.module.css";

const source = "https://github.com/kianbqh/sentinel-risk-platform/blob/ea06b1a8b4d29c7bbc5eb33d254126ac86741656/results/ops/local/drill-db-outage.json";

// Recorded offsets at postgres_stopped, the first outage sample, and catch-up.
// All bars represent records, including the repeat. Their order is immaterial.
const snapshots = [
  { committed: 1, end: 1 },
  { committed: 1, end: 22 },
  { committed: 22, end: 22 },
];
const total = snapshots[2].end - snapshots[0].end;
const copy = {
  zh: {
    title: "Kafka 消息回放",
    reset: "重置",
    steps: ["停机", "积压", "恢复"],
    queued: "条待处理消息",
    notes: [
      "关闭 PostgreSQL 时，消费者已追上队尾。每一格代表本次演练中的一条消息。",
      "数据库离线期间，Kafka 收到 21 条消息。队尾从 1 移到 22，消费者提交的位置仍是 1。",
      "数据库恢复后，消费者用 5.23 秒清空积压。21 条消息中有 1 条重复，20 个不同的告警各建了 1 个案件。",
    ],
    scope: "本地演练 · 合成消息",
    link: "原始记录",
  },
  en: {
    title: "Kafka replay",
    reset: "Reset",
    steps: ["Stop", "Queue", "Recover"],
    queued: "messages waiting",
    notes: [
      "When I stopped PostgreSQL, the consumer was caught up. Each slot represents one message in the drill.",
      "With PostgreSQL offline, Kafka received 21 messages. The end offset moved from 1 to 22. The consumer stayed at 1.",
      "The queue drained 5.23 seconds after restart. One of the 21 messages was a repeat, so each of the 20 distinct alerts opened just one case.",
    ],
    scope: "Local drill · Synthetic data",
    link: "Source JSON",
  },
};

export function Drill({ locale }: { locale: "zh" | "en" }) {
  const [step, setStep] = useState(1);
  const id = useId();
  const text = copy[locale];
  const { committed, end } = snapshots[step];

  return (
    <div className={styles.drill} data-drill={step}>
      <div className={styles.bar}>
        <strong>{text.title}</strong>
        <button type="button" data-reset onClick={() => setStep(0)}>
          <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
            <path d="M3 3v5h5M3.2 8a7 7 0 1 1 .4 5" />
          </svg>
          {text.reset}
        </button>
      </div>
      <div className={styles.steps} role="radiogroup" aria-label={text.title}>
        {text.steps.map((label, index) => (
          <label key={label}>
            <input
              type="radio"
              name={id}
              value={index}
              checked={step === index}
              onChange={() => setStep(index)}
            />
            <span aria-hidden="true">0{index + 1}</span>
            {label}
          </label>
        ))}
      </div>
      <div aria-live="polite" aria-atomic="true">
        <div className={styles.reading}>
          <div>
            <b data-backlog>{end - committed}</b>
            {text.queued}
          </div>
          <div>
            <span data-offsets>{committed} / {end}</span>
            committed / end
          </div>
        </div>
        <div className={styles.strip} aria-hidden="true">
          {Array.from({ length: total }, (_, index) => <i key={index} />)}
        </div>
        <p className={styles.note}>{text.notes[step]}</p>
      </div>
      <div className={styles.source}>
        <span>{text.scope}</span>
        <a href={source} target="_blank" rel="noreferrer">
          {text.link}
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
            <path d="M3 13 13 3M4 3h9v9" />
          </svg>
        </a>
      </div>
    </div>
  );
}
