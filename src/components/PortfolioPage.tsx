/* eslint-disable @next/next/no-img-element */

import Image from "next/image";
import {
  ArrowUpRightIcon,
  EnvelopeSimpleIcon,
  GithubLogoIcon,
} from "@phosphor-icons/react/ssr";

import type {
  ExternalLink,
  ProjectContent,
  SiteContent,
} from "@/content/types";

import { LanguageSwitch } from "./LanguageSwitch";
import { PageMotion } from "./PageMotion";

function Header({ content }: { content: SiteContent }) {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <a className="wordmark" href="#top" aria-label={content.identity.name}>
          {content.identity.name}
        </a>

        <nav className="primary-nav" aria-label={content.ui.menuLabel}>
          {content.navigation.map((item, index) => (
            <a
              key={item.href}
              className={index === 2 || index === 3 ? "nav-optional" : undefined}
              href={item.href}
            >
              {item.label}
            </a>
          ))}
          <LanguageSwitch
            href={content.languageSwitch.href}
            label={content.languageSwitch.label}
            ariaLabel={content.ui.languageLabel}
          />
        </nav>
      </div>
    </header>
  );
}

function HeroVisual({ content }: { content: SiteContent }) {
  return (
    <figure className="hero-figure" data-hero-visual>
      <picture className="hero-picture">
        <source
          media="(max-width: 767px)"
          srcSet="/images/hero-system-mobile.webp"
        />
        <img
          src="/images/hero-system-desktop.webp"
          alt={content.metadata.imageAlt}
          width="1584"
          height="1000"
          decoding="sync"
        />
      </picture>
      <figcaption className="media-caption">
        {content.ui.conceptCaption}
      </figcaption>
    </figure>
  );
}

function LinkIcon({ link }: { link: ExternalLink }) {
  if (link.id.includes("github")) {
    return <GithubLogoIcon aria-hidden="true" size={18} weight="regular" />;
  }

  if (link.href.startsWith("mailto:")) {
    return (
      <EnvelopeSimpleIcon aria-hidden="true" size={18} weight="regular" />
    );
  }

  return <ArrowUpRightIcon aria-hidden="true" size={18} weight="regular" />;
}

function ActionLink({
  link,
  externalLabel,
  className = "action-link",
}: {
  link: ExternalLink;
  externalLabel: string;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={link.href}
      target={link.external ? "_blank" : undefined}
      rel={link.external ? "noreferrer" : undefined}
    >
      <span>{link.label}</span>
      <LinkIcon link={link} />
      {link.external ? <span className="sr-only">({externalLabel})</span> : null}
    </a>
  );
}

function ProjectDetails({
  project,
  content,
  compact = false,
}: {
  project: ProjectContent;
  content: SiteContent;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "project-details compact" : "project-details"}>
      <div className="detail-block">
        <h3>{content.ui.contributionLabel}</h3>
        <p>{project.contribution}</p>
      </div>
      <div className="detail-block">
        <h3>{content.ui.boundaryLabel}</h3>
        <p>{project.boundary}</p>
      </div>
    </div>
  );
}

function Hero({ content }: { content: SiteContent }) {
  return (
    <section id="top" className="hero-panel" data-story-hero>
      <div className="hero-surface" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy" data-hero-inner>
          <p className="hero-identity" data-hero-identity>
            <strong>{content.identity.name}</strong>
            <span aria-hidden="true">/</span>
            <span>{content.identity.role}</span>
          </p>
          <h1 data-hero-title>{content.hero.headline}</h1>
          <p className="hero-lede" data-hero-copy>
            <span>{content.hero.lede}</span>
            <strong>{content.hero.principle}</strong>
          </p>
          <div className="hero-actions" data-hero-actions>
            <a className="button button-primary" href={content.hero.primaryCta.href}>
              {content.hero.primaryCta.label}
            </a>
            <a
              className="button button-secondary"
              href={content.hero.secondaryCta.href}
            >
              {content.hero.secondaryCta.label}
            </a>
          </div>
        </div>
        <HeroVisual content={content} />
      </div>
    </section>
  );
}

function FlagshipWork({ content }: { content: SiteContent }) {
  const project = content.work.projects[0];

  return (
    <section
      id={content.work.id}
      className="flagship-panel anchor-section"
      aria-labelledby="work-title"
      data-story-flagship
    >
      <div className="flagship-media" data-flagship-media aria-hidden="true">
        <img
          src="/images/hero-system-desktop.webp"
          alt=""
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <div className="flagship-shade" aria-hidden="true" />
      <div className="shell flagship-layout" data-flagship-copy>
        <div className="flagship-heading">
          <p className="section-label">{content.work.title}</p>
          <p className="project-descriptor">{project.descriptor}</p>
          <h2 id="work-title">{project.title}</h2>
          <p className="project-question">{project.question}</p>
        </div>

        <div className="flagship-body">
          <div className="overview-copy">
            {project.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <ProjectDetails project={project} content={content} compact />
          <div className="project-footer">
            <p className="technology-line">
              <span className="sr-only">{content.ui.toolsLabel}: </span>
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </p>
            <ActionLink
              link={project.links[0]}
              externalLabel={content.ui.externalLabel}
              className="action-link action-link-strong"
            />
          </div>
          <p className="media-caption flagship-caption">
            {content.ui.conceptCaption}
          </p>
        </div>
      </div>
    </section>
  );
}

function ProjectLedger({ content }: { content: SiteContent }) {
  return (
    <section className="project-ledger" aria-label={content.work.title}>
      <div className="shell ledger-inner">
        <p className="ledger-intro" data-reveal>
          {content.work.intro}
        </p>
        <div className="ledger-list">
          {content.work.projects.slice(1).map((project, index) => (
            <article
              key={project.id}
              className={index % 2 === 0 ? "project-row" : "project-row reverse"}
              data-project-id={project.id}
              data-reveal
            >
              <div className="project-heading">
                <p className="project-descriptor">{project.descriptor}</p>
                <h2>{project.title}</h2>
                <p className="project-question">{project.question}</p>
              </div>
              <div className="project-copy">
                <div className="overview-copy">
                  {project.overview.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <ProjectDetails project={project} content={content} />
                <p className="technology-line">
                  <span className="sr-only">{content.ui.toolsLabel}: </span>
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </p>
                <ActionLink
                  link={project.links[0]}
                  externalLabel={content.ui.externalLabel}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Research({ content }: { content: SiteContent }) {
  return (
    <section
      id={content.research.id}
      className="research-section anchor-section"
      aria-labelledby="research-title"
    >
      <div className="shell research-inner">
        <div className="research-attitude" data-reveal>
          <div className="research-statement">
            <h2 id="research-title">{content.research.attitude.title}</h2>
            <p>{content.research.attitude.body}</p>
          </div>
          <figure className="research-figure">
            <Image
              src="/images/research-system.webp"
              alt={content.metadata.imageAlt}
              width={1536}
              height={1024}
              sizes="(max-width: 767px) 100vw, 58vw"
            />
            <figcaption className="media-caption">
              {content.ui.conceptCaption}
            </figcaption>
          </figure>
        </div>

        <article className="research-note" data-reveal>
          <div className="note-heading">
            <p className="note-period">{content.research.note.period}</p>
            <h2>{content.research.note.title}</h2>
          </div>
          <div className="note-body">
            <p className="note-lede">{content.research.note.body}</p>
            <div className="finding-list">
              {content.research.note.findings.map((finding) => (
                <p key={finding}>{finding}</p>
              ))}
            </div>
            <div className="boundary-note">
              <h3>{content.ui.boundaryLabel}</h3>
              <p>{content.research.note.boundary}</p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}

function Journey({ content }: { content: SiteContent }) {
  return (
    <section
      id={content.journey.id}
      className="journey-section anchor-section"
      aria-labelledby="journey-title"
    >
      <div className="shell journey-layout">
        <div className="journey-heading" data-reveal>
          <h2 id="journey-title">{content.journey.title}</h2>
          <p>{content.journey.intro}</p>
        </div>
        <div className="timeline">
          {content.journey.entries.map((entry) => (
            <article className="timeline-entry" key={entry.id} data-reveal>
              <p className="timeline-period">{entry.period}</p>
              <div>
                <h3>{entry.title}</h3>
                <p className="timeline-subtitle">{entry.subtitle}</p>
                <p>{entry.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Now({ content }: { content: SiteContent }) {
  return (
    <section
      id={content.now.id}
      className="now-section anchor-section"
      aria-labelledby="now-title"
    >
      <div className="shell now-layout">
        <div className="now-heading" data-reveal>
          <h2 id="now-title">{content.now.title}</h2>
          <p>{content.now.body}</p>
        </div>
        <div className="now-threads">
          {content.now.threads.map((thread) => (
            <article className="now-thread" key={thread.id} data-reveal>
              <h3>{thread.title}</h3>
              <p>{thread.body}</p>
              {thread.link ? (
                <ActionLink
                  link={thread.link}
                  externalLabel={content.ui.externalLabel}
                />
              ) : null}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function SideProject({ content }: { content: SiteContent }) {
  return (
    <section className="side-project-section" aria-labelledby="side-project-title">
      <div className="shell side-project-layout" data-reveal>
        <div className="side-project-heading">
          <p className="section-label">{content.ui.sideProjectLabel}</p>
          <h2 id="side-project-title">{content.sideProject.title}</h2>
          <p>{content.sideProject.body}</p>
          <p className="side-attribution">{content.sideProject.attribution}</p>
          <ActionLink
            link={content.sideProject.link}
            externalLabel={content.ui.externalLabel}
            className="action-link action-link-strong"
          />
        </div>
        <a
          className="starfall-media"
          href={content.sideProject.link.href}
          target="_blank"
          rel="noreferrer"
          aria-label={`${content.sideProject.link.label}. ${content.ui.externalLabel}`}
        >
          <Image
            src={
              content.locale === "en"
                ? "/images/starfall-gameplay.webp"
                : "/images/starfall-circuit.webp"
            }
            alt={content.sideProject.title}
            width={1600}
            height={900}
            sizes="(max-width: 767px) 100vw, 68vw"
          />
        </a>
      </div>
    </section>
  );
}

function Contact({ content }: { content: SiteContent }) {
  return (
    <section
      id={content.contact.id}
      className="contact-section anchor-section"
      aria-labelledby="contact-title"
    >
      <div className="shell contact-layout" data-reveal>
        <h2 id="contact-title">{content.contact.title}</h2>
        <div className="contact-copy">
          <p>{content.contact.body}</p>
          <div className="contact-links">
            {content.contact.links.map((link) => (
              <ActionLink
                key={link.id}
                link={link}
                externalLabel={content.ui.externalLabel}
                className={
                  link.id === "email"
                    ? "action-link action-link-strong"
                    : "action-link"
                }
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer({ content }: { content: SiteContent }) {
  return (
    <footer className="site-footer">
      <div className="shell footer-inner">
        <p>{content.legal.copyright}</p>
        <p>{content.legal.license}</p>
      </div>
    </footer>
  );
}

export function PortfolioPage({ content }: { content: SiteContent }) {
  return (
    <>
      <a className="skip-link" href="#main-content">
        {content.ui.skipLink}
      </a>
      <Header content={content} />
      <main id="main-content" className="page-motion-root" tabIndex={-1}>
        <Hero content={content} />
        <FlagshipWork content={content} />
        <ProjectLedger content={content} />
        <Research content={content} />
        <Journey content={content} />
        <Now content={content} />
        <SideProject content={content} />
        <Contact content={content} />
      </main>
      <PageMotion />
      <Footer content={content} />
    </>
  );
}
