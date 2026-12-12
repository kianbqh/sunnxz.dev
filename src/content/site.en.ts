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
    role: "AI Research & Engineering",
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
      "I’m an ECE master’s student at UC San Diego. I study how language models reason, when they use tools and where they fail.",
    principle: "Stay curious. Keep thinking.",
    primaryCta: { label: "View work", href: "#work" },
    secondaryCta: { label: "Contact me", href: "#contact" },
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
          caption: "Two different meals show web segmentation and mobile upload. Open either image for the full screenshot.",
        },
        title: "Nutri-flow",
        descriptor: "From a meal photo to a working application",
        question:
          "What can you build once a model knows what is on the plate?",
        overview: [
          "My capstone connects meal photos, food segmentation, nutrition retrieval, and user history to everyday meal suggestions. It estimates portions from segmented regions. In one acceptance test, the model mistook part of a dinner for candy. The advice then told the diner to cut back on candy.",
        ],
        contribution:
          "I trained the model, built both clients and deployed the backend. RabbitMQ and LangGraph handle the asynchronous analysis.",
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
        id: "sentinel",
        title: "Sentinel",
        descriptor: "From risk scores to human review",
        question: "Can one alert open two cases after a database outage?",
        overview: [
          "In a local replay, each of 10,000 transactions received one score. In a separate drill, I stopped PostgreSQL and sent 21 synthetic messages, including one repeat.",
        ],
        contribution:
          "I connected scoring and review through Kafka and checked the cases after recovery. Each of the 20 distinct alerts opened exactly one case. This drill tested deduplication after a local outage.",
        technologies: ["Kafka", "Spark", "PostgreSQL"],
        links: [
          {
            id: "sentinel-github",
            label: "View replay and drill records",
            href: "https://github.com/kianbqh/sentinel-risk-platform",
            external: true,
          },
        ],
      },
      {
        id: "objective-testing",
        title: "VAE and diffusion",
        descriptor: "ECE 285 course project",
        question: "Why can a model copy a digit but struggle to draw one from scratch?",
        overview: [
          "In a paired MNIST experiment, a VAE trained without the KL term still reconstructed its inputs. When we sampled from a standard normal prior, it produced blurry textures.",
        ],
        contribution:
          "We compared reconstructions with fresh samples and independently implemented the loss formulas to check both values and gradients in the training code.",
        technologies: ["MNIST", "VAE", "DDPM"],
        links: [
          {
            id: "objective-testing-github",
            label: "Explore the experiments",
            href: "https://github.com/kianbqh/ece285-objective-testing",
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
        period: "Sep 2026 to present",
        title: "University of California San Diego",
        subtitle:
          "M.S. student in Electrical and Computer Engineering",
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
          "I built a WeChat Mini Program for my family to choose meals. We can dictate a recipe, edit the AI draft and save it to a shared cookbook.",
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
