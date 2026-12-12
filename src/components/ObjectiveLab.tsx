"use client";

import { useState } from "react";

import styles from "./ObjectiveLab.module.css";

const report =
  "https://github.com/kianbqh/ece285-objective-testing/blob/main/phase2/results/followup/followup_01/a1_ablation.md";

// Preserve the row order and check identifiers from the A1 ablation.
const groups = [
  {
    model: "VAE",
    cases: [
      { id: "beta_all", zh: "全项乘 β", en: "β on all terms" },
      { id: "kl_omitted", zh: "漏掉 KL", en: "Missing KL" },
      { id: "kl_sign", zh: "KL 符号反转", en: "KL sign flipped" },
      { id: "detach_recon", zh: "重建梯度断开", en: "Recon. detached" },
    ],
  },
  {
    model: "DDPM",
    cases: [
      { id: "target_x0", zh: "目标换成原图", en: "Image as target" },
      { id: "reduction_sum", zh: "均值改为求和", en: "Mean to sum" },
      { id: "target_bias", zh: "噪声目标偏移", en: "Biased target" },
      { id: "detach_pred", zh: "预测梯度断开", en: "Output detached" },
    ],
  },
] as const;

const checks = [
  {
    id: "S-grad",
    hits: [[false, false, false, true], [false, false, false, true]],
    zh: {
      name: "数值梯度检查",
      finding: "删掉 KL 项后，两个梯度依旧吻合。它们都在对同一个写错的公式求导。",
    },
    en: {
      name: "Numerical gradients",
      finding: "Even with the KL term missing, the two gradients agree. Both differentiate the same incorrect formula.",
    },
  },
  {
    id: "C1",
    hits: [[true, true, true, false], [true, true, false, true]],
    zh: {
      name: "梯度关系检查",
      finding: "比较两次梯度的差值时，噪声目标里的固定偏移会抵消。这项检查因此漏掉了它。",
    },
    en: {
      name: "Gradient relations",
      finding: "A constant shift in the noise target cancels when we compare gradients. That lets the bias slip through.",
    },
  },
  {
    id: "M",
    hits: [[true, true, true, true], [true, true, true, true]],
    zh: {
      name: "独立公式对照",
      finding: "我们独立实现了目标公式，再逐项比对损失值和参数梯度。8 类错误全部检出，3,248 次正确对照中没有误报。",
    },
    en: {
      name: "Independent formula",
      finding: "Checking both the loss and parameter gradients against an independent formula caught all eight errors, with no false alarms in 3,248 control probes.",
    },
  },
];

const copy = {
  zh: {
    title: "梯度算对了，损失函数就写对了吗？",
    intro: "我们在 VAE 和 DDPM 的训练目标里植入了 8 类错误。每类测试 406 次，全部被发现才算检出。",
    select: "选择检查方法",
    count: "检出数",
    caught: "检出",
    missed: "漏检",
    source: "查看逐项实验记录",
    external: "在新标签页打开",
  },
  en: {
    title: "Can a correct gradient hide a wrong loss?",
    intro: "We planted eight kinds of errors in VAE and DDPM training objectives. A check had to flag an error on all 406 probes to count as a hit.",
    select: "Choose a check",
    count: "Detected",
    caught: "Caught",
    missed: "Missed",
    source: "See the experiment results",
    external: "Opens in a new tab",
  },
};

function Mark({ hit }: { hit: boolean }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d={hit ? "M4 12.5 9.5 18 20 6.5" : "M6 6 18 18 M18 6 6 18"} />
    </svg>
  );
}

export function ObjectiveLab({ locale }: { locale: "zh" | "en" }) {
  const [selected, setSelected] = useState(1);
  const active = checks[selected];
  const t = copy[locale];

  return (
    <article className={styles.lab}>
      <div className={styles.study}>
        <h3>{t.title}</h3>
        <p className={styles.intro}>{t.intro}</p>
        <div role="group" aria-label={t.select} className={styles.controls}>
          <div className={styles.headings} aria-hidden="true">
            <span>{t.select}</span>
            <span>{t.count}</span>
          </div>
          {checks.map((check, index) => (
            <button
              key={check.id}
              type="button"
              aria-pressed={index === selected}
              onClick={() => setSelected(index)}
              className={styles.choice}
            >
              <span className={styles.dot} aria-hidden="true" />
              <span>{check[locale].name}</span>
              <span className={styles.score}>{check.hits.flat().filter(Boolean).length}/8</span>
            </button>
          ))}
        </div>
      </div>
      <figure className={styles.matrix}>
        <div className={styles.legend} aria-hidden="true">
          <span><Mark hit />{t.caught}</span>
          <span><Mark hit={false} />{t.missed}</span>
        </div>
        {groups.map(({ model, cases }, row) => (
          <div key={model} className={styles.row}>
            <div className={styles.model}>{model}</div>
            <ul>
              {cases.map((item, col) => {
                const hit = active.hits[row][col];
                return (
                  <li key={item.id}>
                    <span className={styles.cell} data-hit={hit}>
                      <Mark hit={hit} />
                      <span className="sr-only">{hit ? t.caught : t.missed} </span>
                    </span>
                    {item[locale]}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <figcaption>
          <p aria-live="polite" aria-atomic="true">{active[locale].finding}</p>
          <a className={styles.source} href={report} target="_blank" rel="noreferrer">
            {t.source}
            <svg aria-hidden="true" width="17" height="17" viewBox="0 0 16 16" fill="none">
              <path d="M3 13 13 3M3 3h10v10" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <span className="sr-only"> ({t.external})</span>
          </a>
        </figcaption>
      </figure>
    </article>
  );
}
