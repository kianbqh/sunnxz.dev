import type { SiteContent } from "./types";

export const siteEn = {
  locale: "en",
  lang: "en",
  canonical: "https://www.sunnxz.dev/en/",
  metadata: {
    title: "Qihan Bao | AI Research and Systems Engineering",
    description:
      "The personal site of Qihan Bao, exploring LLM inference and evaluation, scientific machine learning, generative models, and end-to-end AI systems.",
    siteName: "Qihan Bao",
    imageAlt:
      "Conceptual particle trajectories converging into a layered system",
  },
  identity: {
    name: "Qihan Bao",
    role: "AI Research Engineer",
  },
  navigation: [
    { label: "Work", href: "#work" },
    { label: "Research", href: "#research" },
    { label: "Journey", href: "#journey" },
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
    languageLabel: "Switch to the Chinese page",
    conceptCaption: "Concept visual, not experimental data",
    problemLabel: "Question",
    contributionLabel: "My contribution",
    boundaryLabel: "Boundary",
    toolsLabel: "Implementation threads",
    externalLabel: "Opens in a new tab",
    sideProjectLabel: "Side project",
  },
  hero: {
    headline: "Between models and the real world",
    lede:
      "I study model reasoning and evaluation, then turn those ideas into systems people can inspect and use.",
    principle: "Stay curious. Keep thinking.",
    primaryCta: { label: "Explore selected work", href: "#work" },
    secondaryCta: { label: "Start a conversation", href: "#contact" },
  },
  work: {
    id: "work",
    title: "Selected work",
    intro:
      "A model is only the beginning. I care about individual contribution, system behavior, and whether each conclusion is supported by evidence.",
    projects: [
      {
        id: "nutri-flow",
        title: "Nutri-flow",
        descriptor: "From vision model to complete system",
        question:
          "What happens after a vision model recognizes the food in an image?",
        overview: [
          "I built Nutri-flow end to end, from FoodSeg103 semantic segmentation and asynchronous analysis to an Agent workflow, clients, and deployment.",
          "The system combines segmentation, nutrition retrieval, and user memory before generating advice with a rules-based fallback.",
        ],
        contribution:
          "I implemented the model, Agent workflow, backend services, client applications, and deployment. The system uses a pretrained Swin Transformer, learnable multiscale fusion, RabbitMQ, and LangGraph.",
        boundary:
          "This is a graduation project and controlled demonstration. Its nutrition estimates are approximate and are not medical guidance.",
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
        descriptor: "Scientific machine learning and evaluation",
        question:
          "Can machine learning improve jet transverse momentum reconstruction in a high-background setting?",
        overview: [
          "The study embedded PYTHIA6 hard-jet events in simulated thermal background and clustered jets with FastJet anti-kT.",
          "We compared MLP, random forest, and linear regression models with area-based subtraction.",
        ],
        contribution:
          "As project lead and a co-first author in a four-person team, I coordinated the study and contributed to the code, experimental design, figures, and paper.",
        boundary:
          "The evaluation used Monte Carlo simulation rather than real collision data. The published title refers to jet energy, while this page follows the actual target, jet transverse momentum.",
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
        descriptor: "LoRA adaptation experiments",
        question:
          "How can distinct portrait styles be explored without retraining a foundation diffusion model?",
        overview: [
          "I trained LoRA adapters for nine portrait style categories on a pretrained diffusion model and ran image-to-image experiments.",
          "The paper's wider system also included conditional diffusion and F-ESRGAN enhancement.",
        ],
        contribution:
          "As a co-first author in a three-person team, my confirmed contribution was the LoRA training and portrait generation experiments.",
        boundary:
          "The LoRA experiments are my confirmed work. The F-ESRGAN component and full paper architecture should not be attributed to me individually.",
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
      title: "Research also means knowing when the evidence is not enough",
      body:
        "I care about precise questions, reviewable evaluation, and conclusions that do not outrun the evidence. Successful experiments matter, but so do limitations and the decision to stop.",
    },
    note: {
      id: "qwen-ttc",
      period: "Mar 2026 to Apr 2026",
      title: "A test-time compute study that did not become a paper",
      body:
        "I worked with a doctoral researcher at a German university on small-scale Qwen2.5 sampling experiments for MATH and AIME 2024. I used Slurm to manage cluster jobs and explore different inference budgets.",
      findings: [
        "Make the evaluation and experiment record reviewable before scaling the compute budget.",
        "Stopping short of a strong claim can be the correct research decision.",
      ],
      boundary:
        "The work remained exploratory and produced no mature conclusion or public result. The exact checkpoint and complete record were not retained, so I do not present it as a scaling law or systematic model training experience.",
    },
  },
  journey: {
    id: "journey",
    title: "Journey and education",
    intro:
      "These experiences shaped how I think about models, experiments, and the boundaries of real systems.",
    entries: [
      {
        id: "swu",
        period: "Sep 2022 to Jul 2026",
        title: "Southwest University",
        subtitle: "Bachelor of Engineering in Software Engineering",
        body: "Completed the degree and formally graduated.",
      },
      {
        id: "chinasoft",
        period: "Mar 2025 to May 2025",
        title: "Chinasoft Excellence, Chongqing",
        subtitle: "University-industry graduation training",
        body:
          "Served as project manager and Agent design lead in a six-person team. I coordinated delivery and designed a MaxKB smart-home Agent/RAG workflow with tool and data-source routing.",
      },
      {
        id: "ucsd",
        period: "Enrollment timing pending",
        title: "University of California San Diego",
        subtitle:
          "Admitted to the M.S. program in Electrical and Computer Engineering",
        body:
          "I have received admission to the ECE master's program. My enrollment timing is pending.",
      },
    ],
  },
  now: {
    id: "now",
    title: "I am bringing inference questions and systems questions together",
    body:
      "My current focus is LLM inference, evaluation, and systems work. I also maintain completed projects and explore more natural structured input for a household tool.",
    threads: [
      {
        id: "llm-inference",
        title: "LLM inference and evaluation",
        body:
          "Exploring test-time compute, sampling strategies, and evaluation designs that can be inspected and reproduced.",
      },
      {
        id: "systems",
        title: "Models inside systems",
        body:
          "Thinking about model serving, asynchronous work, graceful fallback, and the boundary between a demo and dependable use.",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "A WeChat Mini Program used only by my household. The core application is implemented, while voice input and LLM-assisted structured recipe entry remain in development.",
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
    body: "A small interactive experiment about orbit, energy, and choice.",
    attribution:
      "Independently designed and developed, with AI-assisted implementation.",
    link: {
      id: "starfall-live",
      label: "Enter Starfall Circuit",
      href: "https://play.sunnxz.dev",
      external: true,
    },
  },
  contact: {
    id: "contact",
    title:
      "If you are also exploring how models become real systems, let us talk",
    body:
      "I welcome conversations about LLM inference and evaluation, applied machine learning, Agent systems, and research engineering.",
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
    copyright: "© 2026 Qihan Bao",
    license:
      "Code is available under the MIT License. Personal writing and project assets remain all rights reserved.",
  },
} satisfies SiteContent;
