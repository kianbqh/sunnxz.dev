import type { SiteContent } from "./types";

export const siteEn = {
  locale: "en",
  lang: "en",
  canonical: "https://www.sunnxz.dev/en/",
  metadata: {
    title: "Kian | Personal site",
    description:
      "I’m Kian, an ECE master’s student at UC San Diego. My interests include RSI, post-training, and software systems. Here are my projects, papers, and experiments.",
    siteName: "Kian",
    imageAlt:
      "A traveler on the Pacific cliffs watches a humpback whale fly across the setting sun",
  },
  identity: {
    name: "Kian",
    role: "ECE master’s student at UC San Diego",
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
    contributionLabel: "Technical details",
    toolsLabel: "Technologies used",
    externalLabel: "Opens in a new tab",
    sideProjectLabel: "Side project",
  },
  hero: {
    greeting: "Hi, I’m",
    lede: [
      "I’m an ECE master’s student at UC San Diego. ",
      "My interests include RSI, post-training, and software systems.",
    ],
    primaryCta: { label: "See my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },
  work: {
    id: "work",
    title: "Selected work",
    intro: "Two software projects and two papers I published as a co-first author.",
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
        descriptor: "Capstone · Web and mobile",
        question: "What can lunch tell you about dinner?",
        overview: [
          "Upload a photo and Nutri-flow identifies each food on your plate, looks up its nutritional value and uses your meal history to suggest what to eat next.",
          "In one test, the model mistook part of a dinner for candy. Its advice was to eat less candy.",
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
        id: "sentinel",
        title: "Sentinel",
        descriptor: "From risk scores to human review",
        question: "Can one alert open two cases after a database outage?",
        overview: [
          "In a local replay, each of 10,000 transactions received one score. In a separate drill, I stopped PostgreSQL and sent 21 synthetic messages, including one repeat.",
        ],
        contribution:
          "I used Kafka to connect risk scoring to human review. After the database recovered, I checked the cases against the 21 messages. Each of the 20 distinct alerts opened one case, and the repeated message didn’t open another.",
        technologies: ["Kafka", "Spark", "PostgreSQL"],
        links: [
          {
            id: "sentinel-github",
            label: "View drill records",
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
        descriptor: "Particle physics · SPIE 2025",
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
        descriptor: "Portrait generation · IEEE ICDSCA 2024",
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
      title: "Research notes",
      body: "What happens when you change one setting?",
    },
    note: {
      id: "qwen-ttc",
      period: "Mar 2026 to Apr 2026",
      title: "Does more inference compute help Qwen2.5 solve math problems?",
      body:
        "I worked with a PhD student at a German university to compare how Qwen2.5 solved problems from MATH and AIME 2024 under different inference budgets. I ran the cluster jobs with Slurm.",
      findings: [
        "The sample was too small to draw a firm conclusion.",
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
        body: "Machine Learning and Data Science Track",
      },
    ],
  },
  now: {
    id: "now",
    title: "What I’m working on",
    body: "I’ve been running failure drills on backend services and building a meal planner for my family.",
    threads: [
      {
        id: "systems",
        title: "Recovery and idempotency",
        body: "I send a batch of messages while the database is offline, deliberately sending one twice. After recovery, I check each record for missing or duplicate writes.",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "In this WeChat Mini Program, my family can dictate a recipe, review the AI-generated draft, and save it to a shared cookbook.",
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
      "In my space roguelite, you can now earn three Overdrive points per run on top of regular upgrades. Dash through enemy fire to trigger Overdrive, then keep firing faster or press Q to trade the remaining boost for a Starburst that clears nearby bullets.",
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
    body: "Have a project in mind, an idea to share or just want to say hi? I’d love to hear from you.",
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
