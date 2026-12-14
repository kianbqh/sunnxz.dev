import Image from "next/image";
import type { ProjectContent, SiteContent } from "@/content/types";

import { ActionLink } from "./ActionLink";
import { GamePreview } from "./GamePreview";
import { PageMotion } from "./PageMotion";
import { ParticleFlow } from "./ParticleFlow";
import { SiteHeader } from "./SiteHeader";

import "./classic.css";

type PageProps = { content: SiteContent };

function HeroVisual({ content }: PageProps) {
  return (
    <figure className="classic-hero-figure" data-hero-visual>
      <picture className="classic-hero-picture">
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero-system-mobile.webp"
        />
        <img
          src="/images/hero-system-desktop.webp"
          alt={
            content.locale === "zh"
              ? "由粒子轨迹组成的抽象系统图"
              : "Conceptual particle trajectories converging into a layered system"
          }
          width="1584"
          height="1000"
          decoding="sync"
          fetchPriority="high"
        />
      </picture>
      <ParticleFlow variant="flagship" />
    </figure>
  );
}

function Hero({ content }: PageProps) {
  return (
    <section id="top" className="classic-hero-panel" data-story-hero>
      <div className="classic-hero-surface" aria-hidden="true" />
      <div className="shell classic-hero-grid">
        <div className="classic-hero-copy" data-hero-inner>
          <p className="classic-hero-identity" data-hero-identity>
            <strong className="classic-signature-name">{content.identity.name}</strong>
            <span aria-hidden="true">/</span>
            <span lang="en">La Jolla, California</span>
          </p>
          <h1 data-hero-title>
            {content.locale === "zh" ? (
              <>
                <span className="classic-headline-phrase">让想法</span>
                <span className="classic-headline-phrase">在现实中运行</span>
              </>
            ) : (
              "Between models and the real world"
            )}
          </h1>
          <p className="classic-hero-lede" data-hero-copy>
            <span>{content.hero.lede[0]}</span>
            <strong>{content.hero.lede[1]}</strong>
          </p>
          <div className="classic-hero-actions" data-hero-actions>
            <a className="classic-button classic-button-primary" href={content.hero.primaryCta.href}>
              {content.hero.primaryCta.label}
            </a>
            <a className="classic-button" href={content.hero.secondaryCta.href}>
              {content.hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <HeroVisual content={content} />
      </div>
    </section>
  );
}

function ProductVisual({ media, externalLabel }: {
  media: NonNullable<ProjectContent["media"]>;
  externalLabel: string;
}) {
  return (
    <figure className="classic-product-visual">
      <div className="classic-product-screens">
        {(["desktop", "mobile"] as const).map((device) => (
          <a
            key={device}
            className={device === "desktop" ? "classic-product-desktop" : "classic-product-phone"}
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

function ProjectBody({
  content,
  project,
  featured = false,
}: PageProps & { project: ProjectContent; featured?: boolean }) {
  return (
    <div className={featured ? "classic-flagship-body" : "classic-project-copy"}>
      <div className="classic-overview-copy">
        {project.overview.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      </div>
      <div className="classic-detail-block">
        <h3>{content.ui.contributionLabel}</h3>
        <p>{project.contribution}</p>
      </div>
      <div className="classic-project-footer">
        <p className="classic-technology-line">
          <span className="sr-only">{content.ui.toolsLabel}: </span>
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </p>
        <ActionLink
          link={project.links[0]}
          externalLabel={content.ui.externalLabel}
          className={featured ? "classic-action-link classic-action-link-strong" : "classic-action-link"}
        />
      </div>
    </div>
  );
}

function Work({ content }: PageProps) {
  const [featured, ...projects] = content.work.projects;
  return (
    <section
      id={content.work.id}
      className="classic-flagship-panel"
      aria-labelledby="work-title"
      data-story-flagship
    >
      <div className="shell classic-flagship-layout" data-project-id={featured.id} data-flagship-copy>
        <div className="classic-flagship-copy">
          <div className="classic-flagship-heading">
            <p className="classic-section-label">{content.work.title}</p>
            <p className="classic-project-descriptor">{featured.descriptor}</p>
            <h2 id="work-title">{featured.title}</h2>
            <p className="classic-project-question">{featured.question}</p>
          </div>
          <ProjectBody content={content} project={featured} featured />
        </div>
        {featured.media && (
          <ProductVisual media={featured.media} externalLabel={content.ui.externalLabel} />
        )}
      </div>
      <div className="classic-project-ledger">
        <div className="shell classic-ledger-inner">
          <p className="classic-ledger-intro" data-reveal>{content.work.intro}</p>
          <div className="classic-ledger-list">
            {projects.map((project) => (
              <article
                key={project.id}
                className="classic-project-row"
                data-project-id={project.id}
                data-reveal
              >
                <div className="classic-project-heading">
                  <p className="classic-project-descriptor">{project.descriptor}</p>
                  <h2>{project.title}</h2>
                  <p className="classic-project-question">{project.question}</p>
                </div>
                <ProjectBody content={content} project={project} />
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Research({ content }: PageProps) {
  return (
    <section
      id={content.research.id}
      className="classic-research-section"
      aria-labelledby="research-title"
    >
      <div className="shell classic-research-inner">
        <div className="classic-research-attitude" data-reveal>
          <div className="classic-research-statement">
            <h2 id="research-title">{content.research.attitude.title}</h2>
            <p>{content.research.attitude.body}</p>
          </div>
          <figure className="classic-research-figure">
            <Image
              src="/images/research-system.webp"
              alt=""
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 100vw, 58vw"
            />
            <ParticleFlow variant="research" />
          </figure>
        </div>

        <article id={content.research.note.id} className="classic-research-note" data-reveal>
          <div className="classic-note-heading">
            <p className="classic-note-period">{content.research.note.period}</p>
            <h3>{content.research.note.title}</h3>
          </div>
          <div className="classic-note-body">
            <p className="classic-note-lede">{content.research.note.body}</p>
            <div className="classic-finding-list">
              {content.research.note.findings.map((finding) => (
                <p key={finding}>{finding}</p>
              ))}
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Journey({ content }: PageProps) {
  return (
    <section
      id={content.journey.id}
      className="classic-journey-section"
      aria-labelledby="journey-title"
    >
      <div className="shell classic-journey-layout">
        <div className="classic-journey-heading" data-reveal>
          <h2 id="journey-title">{content.journey.title}</h2>
          {content.journey.intro ? <p>{content.journey.intro}</p> : null}
        </div>
        <div className="classic-timeline">
          {content.journey.entries.map((entry) => (
            <article className="classic-timeline-entry" key={entry.id} data-reveal>
              <p className="classic-timeline-period">{entry.period}</p>
              <div>
                <h3>{entry.title}</h3>
                <p className="classic-timeline-subtitle">{entry.subtitle}</p>
                {entry.body ? <p>{entry.body}</p> : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Now({ content }: PageProps) {
  return (
    <section id={content.now.id} className="classic-now-section" aria-labelledby="now-title">
      <div className="shell classic-now-layout">
        <div className="classic-now-heading" data-reveal>
          <h2 id="now-title">{content.now.title}</h2>
          <p>{content.now.body}</p>
        </div>
        <div className="classic-now-threads">
          {content.now.threads.map((thread) => (
            <article className="classic-now-thread" key={thread.id} data-reveal>
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
              {thread.link && (
                <ActionLink
                  link={thread.link}
                  externalLabel={content.ui.externalLabel}
                  className="classic-action-link"
                />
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
    <section id={game.id} className="classic-side-project-section" aria-labelledby="side-project-title">
      <div className="shell classic-side-project-layout" data-reveal>
        <div className="classic-side-project-heading">
          <p className="classic-section-label">{content.ui.sideProjectLabel}</p>
          <h2 id="side-project-title">{game.title}</h2>
          <p>{game.body}</p>
          <ActionLink
            link={game.link}
            externalLabel={content.ui.externalLabel}
            className="classic-action-link classic-action-link-strong"
          />
        </div>
        <GamePreview game={game} locale={content.locale} classic />
      </div>
    </section>
  );
}

function Contact({ content }: PageProps) {
  return (
    <section
      id={content.contact.id}
      className="classic-contact-section"
      aria-labelledby="contact-title"
    >
      <div className="shell classic-contact-layout" data-reveal>
        <h2 id="contact-title">{content.contact.title}</h2>
        <div className="classic-contact-copy">
          <p>{content.contact.body}</p>
          <div className="classic-contact-links">
            {content.contact.links.map((link) => (
              <ActionLink
                key={link.id}
                link={link}
                externalLabel={content.ui.externalLabel}
                className={
                  link.id === "email"
                    ? "classic-action-link classic-action-link-strong"
                    : "classic-action-link"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export function ClassicPage({ content }: PageProps) {
  return (
    <div className="classic-page">
      <a className="skip-link" href="#main-content" tabIndex={0}>
        {content.ui.skipLink}
      </a>
      <SiteHeader content={content} classic />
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
      <footer className="classic-site-footer">
        <div className="shell classic-footer-inner">
          <p>{content.legal.copyright}</p>
          <p>{content.legal.license}</p>
        </div>
      </footer>
    </div>
  );
}
