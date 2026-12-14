import { GameControllerIcon, SunHorizonIcon } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { useId } from "react";

import type { Locale, SiteContent } from "@/content/types";

import styles from "./GamePreview.module.css";

type GamePreviewProps = {
  game: SiteContent["sideProject"];
  locale: Locale;
  classic?: boolean;
};

export function GamePreview({ game, locale, classic = false }: GamePreviewProps) {
  const name = useId();
  const zh = locale === "zh";
  const external = zh ? "在新标签页打开" : "Opens in a new tab";

  return (
    <figure className={styles.preview}>
      <a
        className={classic ? "classic-starfall-media" : "starfall-media"}
        href={game.link.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`${game.link.label} (${external})`}
      >
        <Image
          src="/images/starfall-circuit.webp"
          alt={zh ? "《星烬回路》首页，飞船掠过晨光中的星球" : "Starfall Circuit title screen with a spacecraft above a planet at dawn"}
          width={1304}
          height={744}
          fetchPriority="low"
        />
        <Image
          src="/images/starfall-gameplay.webp"
          alt={zh ? "第二波实战，飞船周围的金圈标出星爆范围，超频还剩 1.4 秒" : "Wave two with 1.4 seconds of Overdrive left. A gold ring marks the Starburst radius."}
          width={1304}
          height={744}
          fetchPriority="low"
        />
      </a>
      <div className={styles.switcher} role="radiogroup" aria-label={zh ? "切换游戏截图" : "Game screenshots"}>
        <label>
          <input type="radio" name={name} value="title" defaultChecked />
          <SunHorizonIcon size={19} aria-hidden="true" />
          {zh ? "晨弧首页" : "Dawn menu"}
        </label>
        <label>
          <input className={styles.play} type="radio" name={name} value="play" />
          <GameControllerIcon size={19} aria-hidden="true" />
          {zh ? "超频实战" : "Overdrive"}
        </label>
      </div>
    </figure>
  );
}
