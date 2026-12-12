export const sectionIds = [
  "work",
  "research",
  "journey",
  "now",
  "contact",
] as const;

export const projectIds = ["nutri-flow", "sentinel", "objective-testing", "jet-pt", "psdiffusion"] as const;

export type SectionId = (typeof sectionIds)[number];
export type ProjectId = (typeof projectIds)[number];
export type Locale = "zh" | "en";

export type ExternalLink = {
  id: string;
  label: string;
  href: string;
  external: boolean;
};
export type ProjectContent = {
  id: ProjectId;
  title: string;
  descriptor: string;
  question: string;
  overview: string[];
  contribution: string;
  technologies: string[];
  links: ExternalLink[];
  media?: {
    desktop: { src: string; alt: string };
    mobile: { src: string; alt: string };
    caption: string;
  };
};

export type JourneyEntry = {
  id: "swu" | "ucsd";
  period: string;
  title: string;
  subtitle: string;
  body: string;
};

export type SiteContent = {
  locale: Locale;
  lang: "zh-CN" | "en";
  canonical: string;
  metadata: {
    title: string;
    description: string;
    siteName: string;
    imageAlt: string;
  };
  identity: {
    name: string;
    role: string;
  };
  navigation: Array<{
    label: string;
    href: `#${SectionId}`;
  }>;
  languageSwitch: {
    label: "EN" | "中文";
    href: "/" | "/en/";
  };
  ui: {
    skipLink: string;
    menuLabel: string;
    homeLabel: string;
    languageLabel: string;
    problemLabel: string;
    contributionLabel: string;
    toolsLabel: string;
    externalLabel: string;
    sideProjectLabel: string;
  };
  hero: {
    headline: string;
    lede: string;
    principle: string;
    primaryCta: { label: string; href: "#work" };
    secondaryCta: { label: string; href: "#contact" };
  };
  work: {
    id: "work";
    title: string;
    intro: string;
    projects: ProjectContent[];
  };
  research: {
    id: "research";
    attitude: {
      title: string;
      body: string;
    };
    note: {
      id: "qwen-ttc";
      period: string;
      title: string;
      body: string;
      findings: string[];
    };
  };
  journey: {
    id: "journey";
    title: string;
    intro: string;
    entries: JourneyEntry[];
  };
  now: {
    id: "now";
    title: string;
    body: string;
    threads: Array<{
      id: "llm-inference" | "systems" | "home-daily-diet";
      title: string;
      body: string;
      link?: ExternalLink;
    }>;
  };
  sideProject: {
    id: "starfall-circuit";
    title: string;
    body: string;
    link: ExternalLink;
  };
  contact: {
    id: "contact";
    title: string;
    body: string;
    links: ExternalLink[];
  };
  legal: {
    copyright: string;
    license: string;
  };
};
