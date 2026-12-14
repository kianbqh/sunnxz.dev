"use client";

import { ArrowLeftIcon, ArrowRightIcon, ArrowUpRightIcon, ArrowsClockwiseIcon, PlanetIcon, XIcon } from "@phosphor-icons/react";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { createPortal, preload } from "react-dom";

import { atlasEn, atlasZh } from "@/content/atlas";
import type { Locale, ProjectContent, SiteContent } from "@/content/types";
import type { mountConstellation, Shape } from "@/lib/constellation";
import { focusSection } from "@/lib/section-navigation";

import styles from "./ProjectAtlas.module.css";

const Evidence = lazy(() => import("./AtlasEvidence").then((m) => ({ default: m.AtlasEvidence })));

type Props = {
  locale: Locale;
  projects: Pick<ProjectContent, "id" | "title">[];
  game: SiteContent["sideProject"];
};

function Spark() {
  return (
    <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true">
      <path d="M16 0C17.6 13.2 18.8 14.4 32 16 18.8 17.6 17.6 18.8 16 32 14.4 18.8 13.2 17.6 0 16 13.2 14.4 14.4 13.2 16 0Z" />
    </svg>
  );
}

type ModelProps = {
  shape: Shape;
  variant: number;
  title: string;
  zh: boolean;
  cycle: () => void;
};

function Model({ shape, variant, title, zh, cycle }: ModelProps) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<ReturnType<typeof mountConstellation> | null>(null);
  const project = useRef({ shape, variant, cycle });
  const [unavailable, setUnavailable] = useState(false);

  useEffect(() => {
    project.current = { shape, variant, cycle };
    scene.current?.select(project.current);
  }, [shape, variant, cycle]);

  useEffect(() => {
    let disposed = false;
    import("@/lib/constellation").then(({ mountConstellation }) => {
      if (disposed || !canvas.current) return;
      scene.current = mountConstellation(canvas.current, project.current, () => project.current.cycle());
    }).catch(() => {
      if (!disposed) setUnavailable(true);
    });
    return () => {
      disposed = true;
      scene.current?.destroy();
      scene.current = null;
    };
  }, []);

  if (unavailable) return <p className={styles.hint} role="status">{zh ? "无法加载三维视图，仍可浏览项目。" : "3D unavailable. Project links still work."}</p>;
  return (
    <canvas
      className={styles.whale}
      ref={canvas}
      tabIndex={0}
      role="img"
      aria-label={title + (zh ? "。拖动或用方向键旋转，Home 键复位。" : ". Drag or use arrow keys to rotate. Home resets the view.")}
    />
  );
}

export function ProjectAtlas({ locale, projects, game }: Props) {
  const zh = locale === "zh";
  const [trigger, setTrigger] = useState<HTMLButtonElement | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(-1);
  const [variant, setVariant] = useState(0);
  const entries = [...projects, game];
  const current = entries[index];
  const id = current?.id ?? "overview";
  const demos = zh ? atlasZh : atlasEn;
  const demo = current && demos[current.id];
  const evidence = id === "nutri-flow" || id === "sentinel" || id === "objective-testing";

  function select(value: number) {
    if (index === value) return;
    setIndex(value);
    setVariant(0);
  }
  function step(delta: number) {
    const from = index < 0 && delta < 0 ? 0 : index;
    select((from + delta + entries.length) % entries.length);
  }
  function cycle() {
    if (demo) setVariant((v) => (v + 1) % demo.controls.length);
  }

  return (
    <>
      <div className={styles.portal}>
        <span className={styles.halo} aria-hidden="true">
          <span className={styles.orbit}><Spark /><Spark /></span>
          <span className={styles.bead}><Spark /></span>
        </span>
        <button
          ref={setTrigger}
          type="button"
          aria-haspopup="dialog"
          aria-controls="project-atlas"
          onClick={() => {
            preload("/images/ddpm-offset.png", { as: "image" });
            select(-1);
            dialog.current?.showModal();
            setOpen(true);
          }}
        >
          <span className={styles.hit} aria-hidden="true" />
          <span className={styles.invite}>
            <PlanetIcon size={23} aria-hidden="true" />
            {zh ? "探索作品星图" : "Project map"}
            <ArrowUpRightIcon size={16} weight="bold" aria-hidden="true" />
          </span>
        </button>
      </div>
      {/* Pinning the hero reparents it. A dialog inside it would silently lose modal focus. */}
      {trigger && createPortal(<dialog
        ref={dialog}
        id="project-atlas"
        aria-label={zh ? "作品星图" : "Project map"}
        className={styles.atlas}
        onClose={() => setOpen(false)}
        onKeyDown={(event) => {
          if (event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
          if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
            event.preventDefault();
            step(event.key === "ArrowLeft" ? -1 : 1);
          } else if (id === "starfall-circuit" && event.key.toLowerCase() === "q") {
            setVariant(2);
          }
        }}
      >
        <div className={styles.layout} data-view={id}>
          <div className={styles.top}>
            <h2><PlanetIcon size={30} aria-hidden="true" />{zh ? "作品星图" : "Project map"}</h2>
            {current && (
              <button type="button" className={styles.back} onClick={() => select(-1)}>
                <ArrowLeftIcon size={16} aria-hidden="true" />{zh ? "回到飞鲸" : "Back to whale"}
              </button>
            )}
            <button className={styles.close} type="button" onClick={() => dialog.current?.close()}
              aria-label={zh ? "关闭星图" : "Close map"}>
              <XIcon size={22} aria-hidden="true" />
            </button>
          </div>
          <div className={styles.stage}>
            <svg className={styles.track} viewBox="0 0 1000 500" preserveAspectRatio="none" aria-hidden="true">
              <ellipse cx="500" cy="250" rx="430" ry="200" />
              <ellipse cx="500" cy="250" rx="446" ry="213" strokeDasharray="1 8" />
            </svg>
            {open && (evidence ? (
              <Suspense fallback={null}>
                <Evidence project={id} zh={zh} variant={variant} onSelect={setVariant} />
              </Suspense>
            ) : (
              <Model shape={id} variant={variant} zh={zh} cycle={cycle}
                title={current?.title ?? (zh ? "三维座头鲸" : "3D humpback whale")} />
            ))}
            <div role="group" aria-label={zh ? "选择作品" : "Choose a project"}>
              {entries.map((item, i) => {
                const a = (i - 1) * 2 * Math.PI / entries.length;
                return (
                  <button type="button" key={item.id} className={styles.star} aria-pressed={i === index}
                    aria-label={item.title} onClick={() => select(i)}
                    style={{ left: (50 + 43*Math.sin(a)).toFixed(2) + "%", top: `clamp(43px, ${(50 - 40*Math.cos(a)).toFixed(2)}%, 100% - 43px)` }}>
                    <Spark />
                    <span>{!zh && item.id === "jet-pt" ? "Jet pT" : item.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
          {current ? (
            <>
              <div className={styles.controls} role="group" aria-label={zh ? "演示选项" : "Demo controls"}>
                {demo.controls.map((label, i) => (
                  <button type="button" key={label} aria-pressed={i === variant} onClick={() => setVariant(i)}>
                    {label}
                  </button>
                ))}
              </div>
              <div className={styles.dock}>
                <div className={styles.navigation}>
                  <button type="button" onClick={() => step(-1)} aria-label={zh ? "上一个作品" : "Previous project"}><ArrowLeftIcon size={20} aria-hidden="true" /></button>
                  <span>0{index + 1} <i>/</i> 0{entries.length}</span>
                  <button type="button" onClick={() => step(1)} aria-label={zh ? "下一个作品" : "Next project"}><ArrowRightIcon size={20} aria-hidden="true" /></button>
                </div>
                <div className={styles.preview} key={id} aria-live="polite" aria-atomic="true">
                  <h3>{current.title}</h3>
                  <p>{demo.details?.[variant - 1] ?? demo.description}</p>
                </div>
                {id === game.id ? (
                  <a className={styles.jump} href={game.link.href} target="_blank" rel="noreferrer">
                    {zh ? "进入游戏" : "Play game"} <ArrowUpRightIcon size={18} aria-hidden="true" />
                  </a>
                ) : (
                  <a className={styles.jump} href={"#" + id} onClick={(event) => {
                    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                    dialog.current?.close();
                    requestAnimationFrame(() => focusSection(id));
                  }}>
                    {zh ? "查看项目" : "View project"} <ArrowRightIcon size={18} aria-hidden="true" />
                  </a>
                )}
              </div>
            </>
          ) : (
            <>
              <p className={styles.hint}>
                <ArrowsClockwiseIcon size={18} aria-hidden="true" />
                {zh ? "拖动飞鲸旋转，点选星星探索作品" : "Drag to rotate. Select a star to explore."}
              </p>
              <div className={styles.directory}>
                {entries.map((item, i) => (
                  <button type="button" key={item.id} onClick={() => select(i)}>
                    <span>0{i + 1}</span>{demos[item.id].topic}
                    <ArrowUpRightIcon size={15} aria-hidden="true" />
                  </button>
                ))}
              </div>
            </>
          )}
        </div>
      </dialog>, trigger.ownerDocument.body)}
    </>
  );
}
