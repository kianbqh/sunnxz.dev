import { useEffect, useRef } from "react";

import { starField } from "@/lib/star-field";
import { DigitComparison } from "./DigitComparison";
import { MealScene } from "./MealScene";
import { QueueScene } from "./QueueScene";
import styles from "./AtlasEvidence.module.css";

type Props = {
  project: "nutri-flow" | "sentinel" | "objective-testing";
  variant: number;
  zh: boolean;
  onSelect: (index: number) => void;
};

function Starlight() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const context = canvas.getContext("2d");
    if (!context) return;
    const observer = new ResizeObserver(() => {
      const w = canvas.clientWidth, h = canvas.clientHeight;
      if (!w || !h) return;
      canvas.width = Math.min(1600, w);
      canvas.height = Math.min(900, h);
      context.putImageData(starField(canvas.width, canvas.height), 0, 0);
    });
    observer.observe(canvas);
    return () => observer.disconnect();
  }, []);
  return <canvas ref={ref} className={styles.sky} aria-hidden="true" />;
}

export function AtlasEvidence(props: Props) {
  return (
    <>
      <Starlight />
      <div className={styles.frame} data-evidence={props.project}>
        {props.project === "nutri-flow" ? <MealScene {...props} /> :
          props.project === "sentinel" ? <QueueScene zh={props.zh} variant={props.variant} /> :
          <DigitComparison {...props} />}
      </div>
    </>
  );
}
