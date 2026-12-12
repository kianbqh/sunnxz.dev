import Image from "next/image";
import {
  ArrowDownIcon, ArrowUpIcon, ArrowUpRightIcon, EnvelopeSimpleIcon,
  GithubLogoIcon, MapPinIcon, PaperPlaneTiltIcon,
} from "@phosphor-icons/react/ssr";

import type { ExternalLink, ProjectContent, SiteContent } from "@/content/types";

import { Drill } from "./Drill";
import { MotionToggle } from "./MotionToggle";
import { ObjectiveLab } from "./ObjectiveLab";
import { PageMotion } from "./PageMotion";
import { Sculpture } from "./Sculpture";
import { SiteHeader } from "./SiteHeader";

import "./studio.css";

function Source({ link }: { link: ExternalLink }) {
  return (
    <a className="source-link" href={link.href} target={link.external ? "_blank" : undefined} rel="noreferrer">
      {link.label}<ArrowUpRightIcon aria-hidden="true" size={18} weight="bold" />
    </a>
  );
}

function Masthead({ content }: { content: SiteContent }) {
  const zh = content.locale === "zh";
  return (
    <section id="top" className="cover" data-story-hero>
      <div className="shell cover-inner">
        <div className="introduction" data-hero-inner>
          <p className="discipline" data-hero-identity>{content.identity.role}</p>
          <h1 data-hero-title>{content.identity.name}<span aria-hidden="true">.</span></h1>
          <p className="bio" data-hero-copy>{content.hero.lede}</p>
          <div className="hero-actions" data-hero-actions>
            <a className="button button-primary" href={content.hero.primaryCta.href}>
              {content.hero.primaryCta.label}<ArrowDownIcon aria-hidden="true" size={19} />
            </a>
            <a className="button" href={content.hero.secondaryCta.href}>
              <EnvelopeSimpleIcon aria-hidden="true" size={19} />{content.hero.secondaryCta.label}
            </a>
          </div>
          <div className="where">
            <span><MapPinIcon aria-hidden="true" size={17} />San Diego, CA</span>
            <a href="https://github.com/kianbqh" target="_blank" rel="noreferrer" aria-label={zh ? "访问我的 GitHub" : "My GitHub profile"}>
              <GithubLogoIcon aria-hidden="true" size={17} weight="fill" />GitHub
              <ArrowUpRightIcon aria-hidden="true" size={14} />
            </a>
          </div>
        </div>
        <Sculpture locale={content.locale} />
      </div>
    </section>
  );
}

function Chapter({ index, title, caption }: { index: string; title: string; caption: string }) {
  return (
    <div className="chapter">
      <span aria-hidden="true">{index}</span><h2>{title}</h2><i aria-hidden="true" /><small>{caption}</small>
    </div>
  );
}

function CaseText({ project }: { project: ProjectContent }) {
  return (
    <div className="case-text">
      <p className="case-tag">{project.technologies.slice(0, 3).join("  /  ")}</p>
      <h3>{project.title}</h3>
      <p className="case-question">{project.question}</p>
      <p>{project.overview[0]}</p>
      <p>{project.contribution}</p>
      <Source link={project.links[0]} />
    </div>
  );
}

function Work({ content }: { content: SiteContent }) {
  const [nutri, sentinel] = content.work.projects;
  const zh = content.locale === "zh";
  return (
    <section className="studio-work" id="work" data-story-flagship>
      <div className="shell" data-flagship-copy>
        <Chapter index="01" title={content.work.title} caption={zh ? "应用与系统" : "Applications & systems"} />
        <article className="case-study" data-project-id={nutri.id}>
          <CaseText project={nutri} />
          {nutri.media && (
            <figure className="screens">
              <div className="screen-pair">
                {([nutri.media.desktop, nutri.media.mobile]).map((image, i) => (
                  <a key={image.src} href={image.src} target="_blank" rel="noreferrer">
                    <Image src={image.src} alt={image.alt} width={i ? 400 : 1387} height={i ? 866 : 702} fetchPriority="low" />
                  </a>
                ))}
              </div>
              <figcaption>{nutri.media.caption}</figcaption>
            </figure>
          )}
        </article>
        <article className="case-study" data-project-id={sentinel.id} data-reveal>
          <CaseText project={sentinel} />
          <Drill locale={content.locale} />
        </article>
      </div>
    </section>
  );
}

function Research({ content }: { content: SiteContent }) {
  const zh = content.locale === "zh";
  const { note } = content.research;
  const [, , objective, ...papers] = content.work.projects;
  return (
    <section className="research-showcase">
      <div id="research" className="study-panel" data-project-id={objective.id}>
        <div className="shell">
          <Chapter index="02" title={content.navigation[1].label} caption={objective.descriptor} />
          <ObjectiveLab locale={content.locale} />
          <div className="experiment-extra">
            <p>{objective.overview[0]}</p><Source link={objective.links[0]} />
          </div>
        </div>
      </div>
      <div className="shell papers">
        <h3 className="minor-heading">{zh ? "会议论文" : "Conference papers"}</h3>
        {papers.map((paper, i) => (
          <article className="paper" key={paper.id} data-project-id={paper.id} data-reveal>
            <div className="project-heading">
              <p className="case-tag">{i === 0 ? "SPIE  ·  2025" : "IEEE ICDSCA  ·  2024"}</p>
              <h2>{paper.title}</h2>
            </div>
            <div><p>{paper.overview[0]}</p><p>{paper.contribution}</p></div>
            <Source link={paper.links[0]} />
          </article>
        ))}
        <article className="paper note" data-reveal>
          <div className="project-heading">
            <p className="case-tag">{zh ? "实验笔记" : "Research note"}　/　{note.period}</p>
            <h3>{note.title}</h3>
          </div>
          <div><p>{note.body}</p><p>{note.findings[0]}</p></div>
        </article>
      </div>
    </section>
  );
}

function Background({ content }: { content: SiteContent }) {
  const zh = content.locale === "zh";
  const game = content.sideProject;
  return (
    <>
      <section className="education" id="journey">
        <div className="shell">
          <Chapter index="03" title={content.journey.title} caption={zh ? "学习经历" : "Academic background"} />
          {[...content.journey.entries].reverse().map((entry) => (
            <article key={entry.id} data-reveal>
              <p className="case-tag">{entry.period}</p>
              <h3>{entry.title}</h3>
              <p>{entry.subtitle}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="shell current" id="now">
        <Chapter index="04" title={content.now.title} caption={zh ? "研究兴趣与业余项目" : "Interests & side projects"} />
        <div className="threads">
          {content.now.threads.map((thread) => (
            <article key={thread.id} data-reveal>
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
              {thread.link && <Source link={thread.link} />}
            </article>
          ))}
        </div>
        <article className="pastime" data-reveal>
          <div>
            <p className="case-tag">{content.ui.sideProjectLabel}</p>
            <h3>{game.title}</h3>
            <p>{game.body}</p><Source link={game.link} />
          </div>
          <Image src="/images/starfall-gameplay.webp" width={1600} height={900} alt={game.title} />
        </article>
      </section>
    </>
  );
}

function Signoff({ content }: { content: SiteContent }) {
  const zh = content.locale === "zh";
  const [email, github] = content.contact.links;
  return (
    <section className="signoff" id="contact">
      <div className="shell">
        <div className="invitation">
          <div><h2>{content.contact.title}</h2><p>{content.contact.body}</p></div>
          <div>
            <a href={email.href}><PaperPlaneTiltIcon aria-hidden="true" size={23} />{email.href.slice(7)}</a>
            <Source link={github} />
          </div>
        </div>
        <footer>
          <span>{content.legal.copyright}</span>
          <details>
            <summary>{zh ? "关于这次改版" : "About this design"}</summary>
            <p>2026.12.12　/　Codex · GPT-6</p>
            <p>{zh ? "这次改版比较了深色时间线和浅色实验手册两种方案。新版用浅底并排展示项目和证据，深色实验区突出不同方法漏掉的错误。Codex 协助实现页面、交互和测试，具体模型子版本未核实。" : "This edition explores a light lab notebook alongside the earlier dark design. The notebook pairs each project with its evidence. The dark experiment highlights which errors each check misses. Codex assisted with implementation, interactions and testing. The specific model variant is unverified."}</p>
            <p>{content.legal.license}</p>
            <a href={zh ? "/classic/" : "/en/classic/"}>{zh ? "对照旧版" : "Compare the classic site"} ↗</a>
          </details>
          <a href="#top">{zh ? "回到顶部" : "Back to top"}<ArrowUpIcon aria-hidden="true" size={16} /></a>
        </footer>
      </div>
    </section>
  );
}

export function Studio({ content }: { content: SiteContent }) {
  return (
    <div className="edition">
      <a className="skip-link" href="#main-content">{content.ui.skipLink}</a>
      <SiteHeader content={content}><MotionToggle locale={content.locale} /></SiteHeader>
      <main id="main-content" className="page-motion-root" tabIndex={-1}>
        <Masthead content={content} />
        <Work content={content} />
        <Research content={content} />
        <Background content={content} />
        <Signoff content={content} />
      </main>
      <PageMotion />
    </div>
  );
}
