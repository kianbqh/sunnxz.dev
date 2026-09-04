import type { SiteContent } from "./types";

export const siteEn = {
  locale: "en",
  lang: "en",
  canonical: "https://www.sunnxz.dev/en/",
  metadata: {
    title: "Kian | AI Research and Engineering",
    description:
      "Kian's personal site, featuring work in LLM inference and evaluation, scientific machine learning, generative models, and AI systems.",
    siteName: "Kian",
    imageAlt:
      "Conceptual particle trajectories converging into a layered system",
  },
  identity: {
    name: "Kian",
    role: "AI Research Engineer",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "Education", href: "#journey" },
    { label: "Now", href: "#now" },
    { label: "Contact", href: "#contact" },
  ],
  languageSwitch: {
    label: "中文",
    href: "/",
  },
  ui: {
    skipLink: "Skip to main content",
    menuLabel: "Primary navigation",
    homeLabel: "Back to top",
    languageLabel: "Switch to the Chinese page",
    problemLabel: "Question",
    contributionLabel: "What I worked on",
    toolsLabel: "Technologies used",
    externalLabel: "Opens in a new tab",
    sideProjectLabel: "Side project",
  },
  hero: {
    headline: "Between models and the real world",
    lede:
      "I study LLM inference and evaluation, and build applications with models, agents, and backend services.",
    principle: "Stay curious. Keep thinking.",
    primaryCta: { label: "See my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },
  work: {
    id: "work",
    title: "Selected work",
    intro:
      "The projects I enjoy most start with a hard question and end with something I can test, use, or ship.",
    projects: [
      {
        id: "nutri-flow",
        media: {
          desktop: {
            src: "/images/nutriflow-segmentation.webp",
            alt: "Nutri-flow web app showing segmented food regions and categories",
          },
          mobile: {
            src: "/images/nutriflow-mobile.webp",
            alt: "Meal preview and upload screen in the Nutri-flow mobile app",
          },
          caption: "Food segmentation on the web, meal uploads on mobile. Open either image for the full screenshot.",
        },
        title: "Nutri-flow",
        descriptor: "From a meal photo to a working application",
        question:
          "What can you build once a model knows what is on the plate?",
        overview: [
          "My capstone connects meal photos, food segmentation, nutrition retrieval, and user history to everyday meal suggestions. The full workflow runs on web and mobile.",
        ],
        contribution:
          "I built and deployed the full application. I trained a Swin Transformer segmentation model with learnable multiscale fusion on FoodSeg103, then connected the analysis pipeline with RabbitMQ and LangGraph.",
        technologies: [
          "Swin Transformer",
          "LangGraph",
          "RabbitMQ",
          "Spring Boot",
          "FastAPI",
        ],
        links: [
          {
            id: "nutri-flow-github",
            label: "View on GitHub",
            href: "https://github.com/kianbqh/Nutri-flow",
            external: true,
          },
        ],
      },
      {
        id: "jet-pt",
        title: "Jet pT reconstruction",
        descriptor: "Machine learning in a simulated thermal background",
        question:
          "Can machine learning improve jet pT reconstruction when the background is noisy?",
        overview: [
          "We embedded PYTHIA6 events in a simulated thermal background and clustered jets with FastJet anti-kT, then compared MLP, random forest, and linear regression against area-based subtraction.",
        ],
        contribution:
          "As project lead and co-first author in a four-person team, I coordinated the study and contributed to the code, experimental design, figures, and paper.",
        technologies: [
          "PYTHIA6",
          "FastJet",
          "anti-kT",
          "MLP",
          "Random Forest",
        ],
        links: [
          {
            id: "jet-doi",
            label: "Read the paper",
            href: "https://doi.org/10.1117/12.3059122",
            external: true,
          },
        ],
      },
      {
        id: "psdiffusion",
        title: "PSDiffusion",
        descriptor: "LoRA portrait experiments in nine styles",
        question:
          "Can LoRA produce different portrait styles without retraining the full diffusion model?",
        overview: [
          "The paper combines conditional diffusion, LoRA style adaptation, and F-ESRGAN enhancement in a portrait-generation pipeline.",
        ],
        contribution:
          "As co-first author in a three-person team, I trained LoRA adapters for nine portrait styles, ran image-to-image experiments, and organized the results.",
        technologies: ["Diffusion", "LoRA", "image-to-image", "F-ESRGAN"],
        links: [
          {
            id: "psdiffusion-doi",
            label: "Read the paper",
            href:
              "https://doi.org/10.1109/ICDSCA63855.2024.10859901",
            external: true,
          },
        ],
      },
    ],
  },
  research: {
    id: "research",
    attitude: {
      title: "Questions worth testing",
      body:
        "When one setting changes, why does the result move? I start with an evaluation plan, then record and compare each run.",
    },
    note: {
      id: "qwen-ttc",
      period: "Mar 2026 to Apr 2026",
      title: "Qwen2.5: inference budgets and math reasoning",
      body:
        "With a PhD student at a German university, I explored Qwen2.5 sampling on MATH and AIME 2024. I ran the cluster jobs with Slurm and compared inference budgets.",
      findings: [
        "This was a small-sample exploration, without a stable conclusion yet.",
      ],
    },
  },
  journey: {
    id: "journey",
    title: "Education",
    intro: "",
    entries: [
      {
        id: "swu",
        period: "Sep 2022 to Jul 2026",
        title: "Southwest University, China",
        subtitle: "Bachelor of Engineering in Software Engineering",
        body: "",
      },
      {
        id: "ucsd",
        period: "Enrollment date TBD",
        title: "University of California San Diego",
        subtitle:
          "Admitted to the M.S. program in Electrical and Computer Engineering",
        body: "",
      },
    ],
  },
  now: {
    id: "now",
    title: "What I'm working on",
    body:
      "More experiments, ongoing projects, and small tools for everyday life.",
    threads: [
      {
        id: "llm-inference",
        title: "LLM inference and evaluation",
        body:
          "Exploring test-time compute, sampling strategies, and evaluation design to compare how different settings perform.",
      },
      {
        id: "systems",
        title: "Models in applications",
        body:
          "Working through service boundaries, asynchronous jobs, and failure recovery to keep model-powered applications running reliably.",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "A diet-tracking WeChat Mini Program for my family. The core features are working; voice input and LLM-assisted recipe entry are still in development.",
        link: {
          id: "home-daily-diet-github",
          label: "View on GitHub",
          href: "https://github.com/kianbqh/home-daily-diet",
          external: true,
        },
      },
    ],
  },
  sideProject: {
    id: "starfall-circuit",
    title: "Starfall Circuit",
    body:
      "A six-minute space roguelite about collecting upgrades, surviving enemy waves, and reaching the final encounter.",
    attribution:
      "I designed and built it myself, with AI help on parts of the implementation.",
    link: {
      id: "starfall-live",
      label: "Enter Starfall Circuit",
      href: "https://play.sunnxz.dev",
      external: true,
    },
  },
  contact: {
    id: "contact",
    title: "Let's talk",
    body:
      "I'm always happy to talk about LLM inference and evaluation, applied machine learning, agent systems, or systems engineering.",
    links: [
      {
        id: "email",
        label: "Send an email",
        href: "mailto:kianbqh@gmail.com",
        external: false,
      },
      {
        id: "github",
        label: "Visit GitHub",
        href: "https://github.com/kianbqh",
        external: true,
      },
    ],
  },
  legal: {
    copyright: "© 2026 Kian",
    license:
      "Code is available under the MIT License. Personal writing and project assets remain all rights reserved.",
  },
} satisfies SiteContent;
