import Image from "next/image";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  CaretDownIcon,
  MapPinIcon,
  PaperPlaneTiltIcon,
} from "@phosphor-icons/react/ssr";

import type { ProjectContent, SiteContent } from "@/content/types";

import { ActionLink } from "./ActionLink";
import { Drill } from "./Drill";
import { GamePreview } from "./GamePreview";
import { MeteorSky } from "./MeteorSky";
import { Nameplate } from "./Nameplate";
import { ObjectiveLab } from "./ObjectiveLab";
import { PacificTime } from "./PacificTime";
import { PageMotion } from "./PageMotion";
import { ParticleFlow } from "./ParticleFlow";
import { ProjectAtlas } from "./ProjectAtlas";
import { ResearchNotes } from "./ResearchNotes";
import { Sculpture } from "./Sculpture";
import { SiteHeader } from "./SiteHeader";

type PageProps = { content: SiteContent };

function Hero({ content }: PageProps) {
  const { hero, identity } = content;
  return (
    <section id="top" className="hero-panel" data-story-hero>
      <div className="hero-grid">
        <div className="hero-copy" data-hero-inner>
          <h1 data-hero-title>
            <span className="headline-phrase greeting">{hero.greeting}</span>{" "}
            <span className="signature">
              <span className="headline-phrase sr-only">{identity.name}</span>
              <Nameplate />
            </span>
          </h1>
          <p className="hero-lede" data-hero-copy>
            {hero.lede.map((part) => (
              <span key={part}>
                {part.split(/(RSI|后训练|软件系统|post-training|software systems)/).map((phrase, i) =>
                  i % 2 ? <strong key={phrase}>{phrase}</strong> : phrase,
                )}
              </span>
            ))}
          </p>
          <div className="hero-actions" data-hero-actions>
            <a className="button button-primary" href={hero.primaryCta.href}>
              {hero.primaryCta.label}
              <ArrowDownIcon size={19} weight="bold" aria-hidden="true" />
            </a>
            <a className="button button-secondary" href={hero.secondaryCta.href}>
              <PaperPlaneTiltIcon size={19} aria-hidden="true" />
              {hero.secondaryCta.label}
            </a>
          </div>
        </div>
      </div>
      <div className="sky-panorama" data-hero-visual>
        <div className="hero-figure">
          <ProjectAtlas
            locale={content.locale}
            projects={content.work.projects.map(({ id, title }) => ({ id, title }))}
            game={content.sideProject}
          />
        </div>
        <MeteorSky />
      </div>
      <div className="hero-caption">
        <span lang="en" className="location">
          <MapPinIcon size={18} aria-hidden="true" />
          La Jolla, CA
          <PacificTime />
        </span>
        <a className="scroll-cue" href="#work" aria-label={content.locale === "zh" ? "向下滚动到作品" : "Scroll to work"}>
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <path id="word-orbit" d="M50 11a39 39 0 1 1 0 78a39 39 0 1 1 0-78" fill="none" />
            <text fill="currentColor">
              <textPath href="#word-orbit" textLength="240">SCROLL TO EXPLORE · SCROLL TO EXPLORE · </textPath>
            </text>
          </svg>
          <ArrowDownIcon size={30} weight="light" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function ProjectText({ project, content }: PageProps & { project: ProjectContent }) {
  return (
    <div className="project-copy">
      <div className="project-heading">
        <p className="project-descriptor">{project.descriptor}</p>
        <h2>{project.title}</h2>
        <p className="project-question">{project.question}</p>
      </div>
      <div className="overview-copy">
        {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="project-actions">
        <details className="project-details">
          <summary>
            {content.ui.contributionLabel}
            <CaretDownIcon size={16} aria-hidden="true" />
          </summary>
          <p>{project.contribution}</p>
          <ul className="technology-line" aria-label={content.ui.toolsLabel}>
            {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
          </ul>
        </details>
        <ActionLink link={project.links[0]} externalLabel={content.ui.externalLabel} />
      </div>
    </div>
  );
}

function ProductVisual({ media, externalLabel }: {
  media: NonNullable<ProjectContent["media"]>;
  externalLabel: string;
}) {
  return (
    <figure className="product-visual">
      <div className="product-screens">
        {(["desktop", "mobile"] as const).map((device) => (
          <a
            key={device}
            className={`product-${device}`}
            href={media[device].src}
            target="_blank"
            rel="noreferrer"
            aria-label={`${media[device].alt}. ${externalLabel}`}
          >
            <Image
              src={media[device].src}
              alt={media[device].alt}
              width={device === "desktop" ? 1387 : 400}
              height={device === "desktop" ? 702 : 866}
              fetchPriority="low"
            />
          </a>
        ))}
      </div>
      <figcaption>{media.caption}</figcaption>
    </figure>
  );
}

function Chapter({ index, label }: { index: string; label: string }) {
  return (
    <div className="chapter" aria-hidden="true" lang="en">
      <span>{index}</span><i />{label}
    </div>
  );
}

function Work({ content }: PageProps) {
  const [featured, sentinel, , ...papers] = content.work.projects;
  return (
    <section
      id={content.work.id}
      className="work-section anchor-section"
      aria-labelledby="work-title"
      data-story-flagship
    >
      <div className="shell">
        <Chapter index="01" label="Portfolio" />
        <div className="section-heading">
          <h2 id="work-title">{content.work.title}</h2>
          <p>{content.work.intro}</p>
        </div>
        <article className="flagship-layout" id={featured.id} data-flagship-copy data-project-id={featured.id}>
          {featured.media && (
            <ProductVisual media={featured.media} externalLabel={content.ui.externalLabel} />
          )}
          <ProjectText project={featured} content={content} />
        </article>
        <article className="flagship-layout sentinel-layout" id={sentinel.id} data-project-id={sentinel.id} data-reveal>
          <ProjectText project={sentinel} content={content} />
          <Drill locale={content.locale} />
        </article>
        <div className="papers">
          {papers.map((project) => (
            <article className="paper" id={project.id} key={project.id} data-project-id={project.id} data-reveal>
              <a className="paper-cover" href={project.links[0].href} target="_blank" rel="noreferrer"
                aria-label={`${project.title} · ${project.links[0].label} (${content.ui.externalLabel})`}>
                <Image
                  className="paper-illustration"
                  src={`/images/${project.id}.webp`}
                  width={1080}
                  height={407}
                  alt=""
                  fetchPriority="low"
                />
              </a>
              <ProjectText project={project} content={content} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research({ content }: PageProps) {
  const objective = content.work.projects[2];
  return (
    <section id={content.research.id} className="research-section anchor-section" aria-labelledby="research-title">
      <div className="shell">
        <div className="research-heading" data-reveal>
          <div className="section-heading">
            <Chapter index="02" label="Experiments" />
            <h2 id="research-title">{content.research.attitude.title}</h2>
            <p>{content.research.attitude.body}</p>
          </div>
          <div className="research-figure" aria-hidden="true">
            <svg viewBox="0 0 410 118" fill="none" stroke="currentColor" strokeWidth="0.9">
              {Array.from({ length: 17 }, (_, i) => (
                <path key={i} d={`M0 ${i * 7} C110 ${i * 8} 165 ${145 - i * 11} 245 60 S360 ${i * 13 - 30} 410 ${i * 6 + 12}`} />
              ))}
            </svg>
            <ParticleFlow variant="research" />
          </div>
        </div>
        <div id={objective.id} data-project-id={objective.id} data-reveal>
          <ObjectiveLab locale={content.locale} />
          <p className="experiment-extra">{objective.overview[0]}</p>
        </div>
        <ResearchNotes content={content} />
      </div>
    </section>
  );
}

function Journey({ content }: PageProps) {
  return (
    <section id={content.journey.id} className="journey-section anchor-section" aria-labelledby="journey-title">
      <div className="coast-window" aria-hidden="true" />
      <div className="shell">
        <div className="section-heading" data-reveal>
          <Chapter index="03" label="Background" />
          <h2 id="journey-title">{content.journey.title}</h2>
          {content.journey.intro && <p>{content.journey.intro}</p>}
        </div>
        <div className="timeline">
          {[...content.journey.entries].reverse().map((entry) => (
            <article className="timeline-entry" key={entry.id} data-reveal>
              <div>
                <h3>{entry.title}</h3>
                <p>{entry.subtitle}</p>
                {entry.body && <p className="degree-track">{entry.body}</p>}
              </div>
              <p className="timeline-period">{entry.period}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Now({ content }: PageProps) {
  return (
    <section id={content.now.id} className="now-section anchor-section" aria-labelledby="now-title">
      <div className="shell journal-layout">
        <div className="section-heading" data-reveal>
          <Chapter index="04" label="Personal projects" />
          <h2 id="now-title">{content.now.title}</h2>
          <p>{content.now.body}</p>
          <Sculpture locale={content.locale} />
        </div>
        <div className="now-threads">
          {content.now.threads.map((thread) => (
            <article className="now-thread" key={thread.id} data-reveal>
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
              {thread.link && (
                <ActionLink link={thread.link} externalLabel={content.ui.externalLabel} />
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SideProject({ content }: PageProps) {
  const game = content.sideProject;
  return (
    <section id={game.id} className="side-project-section" aria-labelledby="side-project-title">
      <div className="shell side-project-layout" data-reveal>
        <div className="side-project-heading">
          <p className="project-descriptor">{content.ui.sideProjectLabel}</p>
          <h2 id="side-project-title">{game.title}</h2>
          <p>{game.body}</p>
          <ActionLink link={game.link} externalLabel={content.ui.externalLabel} />
        </div>
        <GamePreview game={game} locale={content.locale} />
      </div>
    </section>
  );
}

function Contact({ content }: PageProps) {
  return (
    <section id={content.contact.id} className="contact-section anchor-section" aria-labelledby="contact-title">
      <Image className="pier" alt="" src="/images/pier-sunset.webp" width={2172} height={724} fetchPriority="low" />
      <div className="shell" data-reveal>
        <Chapter index="05" label="Contact" />
        <h2 id="contact-title">{content.contact.title}</h2>
        <p>{content.contact.body}</p>
        <div className="contact-links">
          {content.contact.links.map((link) => (
            <ActionLink
              key={link.id}
              link={link}
              externalLabel={content.ui.externalLabel}
              className={link.id === "email" ? "button button-primary" : "button button-secondary"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export function PortfolioPage({ content }: PageProps) {
  return (
    <>
      <a className="skip-link" href="#main-content" tabIndex={0}>
        {content.ui.skipLink}
      </a>
      <SiteHeader content={content} />
      <main id="main-content" className="page-motion-root" tabIndex={-1}>
        <Hero content={content} />
        <Work content={content} />
        <Research content={content} />
        <Journey content={content} />
        <Now content={content} />
        <SideProject content={content} />
        <Contact content={content} />
      </main>
      <PageMotion />
      <footer className="site-footer">
        <div className="shell footer-inner">
          <p>{content.legal.copyright}</p>
          <p>{content.legal.license}</p>
          <a className="icon-control" href="#top" aria-label={content.ui.homeLabel}>
            <ArrowUpIcon size={20} aria-hidden="true" />
          </a>
        </div>
      </footer>
    </>
  );
}
