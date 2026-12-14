import Image from "next/image";
import { ArrowUpRightIcon } from "@phosphor-icons/react/ssr";

import type { SiteContent } from "@/content/types";
import styles from "./ResearchNotes.module.css";

const experiment = {
  zh: {
    title: "给目标噪声加上 0.01",
    body: "我和队友在训练 DDPM 时，故意给目标噪声加了一个固定偏差。验证集上的均方误差保留三位小数仍是 0.021，生成的手写数字与真实样本之间的特征距离却明显增大。每一步去噪时减去估计的偏差，距离就回到了基线附近。不过，正负相抵的误差可能逃过这种检测。",
    alt: "MNIST 实验中，正常模型的特征距离为 20.65，加入偏差后升至 54.19。只调整最终亮度时为 53.10，逐步校正后降至 20.73。",
    image: "查看原图",
    project: "在 GitHub 查看实验",
  },
  en: {
    title: "Adding 0.01 to the noise target",
    body: "My teammate and I added a constant offset to the noise target during DDPM training. Validation MSE still rounded to 0.021, but the feature distance between generated and real digits grew. Subtracting the estimated offset at each denoising step brought the distance back near baseline. This test can miss errors that cancel out across pixels.",
    alt: "On MNIST, feature distance rose from 20.65 to 54.19 with the offset. Matching final brightness gave 53.10, while correcting each step brought it down to 20.73.",
    image: "View full image",
    project: "View experiment on GitHub",
  },
};

export function ResearchNotes({ content }: { content: SiteContent }) {
  const ddpm = experiment[content.locale];
  const { note } = content.research;
  const external = <span className="sr-only">({content.ui.externalLabel})</span>;

  return (
    <div className={styles.notes}>
      <article className={styles.experiment} data-reveal>
        <a
          className={styles.figure}
          href="/images/ddpm-offset.png"
          target="_blank"
          rel="noreferrer"
        >
          <Image
            src="/images/ddpm-offset.png"
            width={1080}
            height={570}
            alt={ddpm.alt}
          />
          <span className={styles.caption}>
            {ddpm.image}
            <ArrowUpRightIcon size={16} aria-hidden="true" />
            {external}
          </span>
        </a>
        <div>
          <p className={styles.label}>UC San Diego · ECE 285</p>
          <h3>{ddpm.title}</h3>
          <p>{ddpm.body}</p>
          <a
            className={`action-link ${styles.source}`}
            href="https://github.com/kianbqh/ece285-objective-testing"
            target="_blank"
            rel="noreferrer"
          >
            {ddpm.project}
            <ArrowUpRightIcon size={18} aria-hidden="true" />
            {external}
          </a>
        </div>
      </article>
      <article id={note.id} className={styles.note} data-reveal>
        <div>
          <p className={styles.label}>{note.period}</p>
          <h3>{note.title}</h3>
        </div>
        <div>
          <p>{note.body}</p>
          {note.findings.map((finding) => (
            <p key={finding} className={styles.finding}>{finding}</p>
          ))}
        </div>
      </article>
    </div>
  );
}
