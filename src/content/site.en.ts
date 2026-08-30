import type { SiteContent } from "./types";

export const siteEn = {
  locale: "en",
  lang: "en",
  canonical: "https://www.sunnxz.dev/en/",
  metadata: {
    title: "Qihan Bao | AI Research and Engineering",
    description:
      "Qihan Bao's personal site, featuring work in LLM inference and evaluation, scientific machine learning, generative models, and AI systems.",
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
    { label: "Experience", href: "#journey" },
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
    conceptCaption: "Illustration; not experimental data.",
    problemLabel: "Question",
    contributionLabel: "What I worked on",
    toolsLabel: "Technologies used",
    externalLabel: "Opens in a new tab",
    sideProjectLabel: "Side project",
  },
  hero: {
    headline: "Between models and the real world",
    lede:
      "I work on LLM inference and evaluation, and build applications around models, agents, and backend systems.",
    principle: "Stay curious. Keep thinking.",
    primaryCta: { label: "See my work", href: "#work" },
    secondaryCta: { label: "Get in touch", href: "#contact" },
  },
  work: {
    id: "work",
    title: "Selected work",
    intro:
      "I've focused these descriptions on the parts I actually worked on. The linked repositories and papers have the implementation details and results.",
    projects: [
      {
        id: "nutri-flow",
        title: "Nutri-flow",
        descriptor: "From a meal photo to a working application",
        question:
          "What can you build once a model knows what is on the plate?",
        overview: [
          "Nutri-flow began as my capstone project. I started with FoodSeg103 semantic segmentation, then built the asynchronous analysis pipeline, agent workflow, web and mobile apps, and deployment around it.",
          "The prototype runs end to end, combining segmentation, nutrition retrieval, and user memory. Its estimates are rough and are not medical advice.",
        ],
        contribution:
          "I built the model, agent workflow, backend services, client applications, and deployment. The model uses a pretrained Swin Transformer with learnable multiscale fusion; RabbitMQ queues the analysis jobs, and LangGraph manages the stateful workflow.",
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
        descriptor: "Jet pT reconstruction in simulated high-background events",
        question:
          "Can machine learning improve jet pT reconstruction when the background is noisy?",
        overview: [
          "The study embedded PYTHIA6 hard-jet events in a simulated thermal background, then clustered the resulting jets with FastJet anti-kT.",
          "We compared an MLP, random forest, and linear regression with area-based subtraction. The results here come from Monte Carlo simulation, not collision data.",
        ],
        contribution:
          "I led the four-person project and was a co-first author. I coordinated the study and contributed to the code, experimental design, figures, and paper.",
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
          "I trained LoRA adapters for nine portrait styles on a pretrained diffusion model and ran the image-to-image experiments.",
          "The paper also includes conditional diffusion and F-ESRGAN enhancement, which were part of the broader team project.",
        ],
        contribution:
          "I was a co-first author in the three-person team. My work focused on LoRA training, portrait-generation experiments, and analysis of the results.",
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
      title: "What I look for in an experiment",
      body:
        "I want the question to be clear, the evaluation to be easy to check, and the claim to match the evidence. If the evidence is not strong enough, I would rather stop there than force a conclusion.",
    },
    note: {
      id: "qwen-ttc",
      period: "Mar 2026 to Apr 2026",
      title: "A test-time compute experiment that did not become a paper",
      body:
        "In spring 2026, I worked with a PhD student at a German university on a small set of Qwen2.5 sampling experiments on MATH and AIME 2024. I used Slurm to run the cluster jobs and compare different inference budgets.",
      findings: [
        "The sample was too small for a stable conclusion, so we stopped instead of trying to turn it into a paper.",
        "The main lesson was to get the evaluation setup and experiment records right before spending more compute.",
      ],
    },
  },
  journey: {
    id: "journey",
    title: "Education and experience",
    intro: "My degree, an industry training project, and the next step I'm still arranging.",
    entries: [
      {
        id: "swu",
        period: "Sep 2022 to Jul 2026",
        title: "Southwest University",
        subtitle: "Bachelor of Engineering in Software Engineering",
        body: "Graduated in July 2026.",
      },
      {
        id: "chinasoft",
        period: "Mar 2025 to May 2025",
        title: "Chinasoft Excellence, Chongqing",
        subtitle: "University-industry capstone program",
        body:
          "I was the project manager and agent design lead in a six-person team. I coordinated delivery and designed a MaxKB smart-home agent/RAG workflow with tool and data-source routing.",
      },
      {
        id: "ucsd",
        period: "Enrollment date TBD",
        title: "University of California San Diego",
        subtitle:
          "Admitted to the M.S. program in Electrical and Computer Engineering",
        body:
          "I've been admitted to the ECE master's program and am still arranging my enrollment date.",
      },
    ],
  },
  now: {
    id: "now",
    title: "What I'm working on now",
    body:
      "Most of my time is going into LLM inference and evaluation. I'm also maintaining older projects and building a diet-tracking mini program for my family.",
    threads: [
      {
        id: "llm-inference",
        title: "LLM inference and evaluation",
        body:
          "I'm exploring test-time compute, sampling strategies, and evaluation design, with an emphasis on keeping clear experiment records.",
      },
      {
        id: "systems",
        title: "Putting models into applications",
        body:
          "I'm working on the engineering around complete applications: how to split services, queue work, and fall back when something fails.",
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
    body: "A small interactive piece about orbit, energy, and choice.",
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
    title: "If you'd like to talk about any of this, get in touch",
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
    copyright: "© 2026 Qihan Bao",
    license:
      "Code is available under the MIT License. Personal writing and project assets remain all rights reserved.",
  },
} satisfies SiteContent;
