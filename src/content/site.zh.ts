import type { SiteContent } from "./types";

export const siteZh = {
  locale: "zh",
  lang: "zh-CN",
  canonical: "https://www.sunnxz.dev/",
  metadata: {
    title: "Kian | AI 研究与工程",
    description:
      "Kian 的个人主页，记录我在 LLM 推理与评测、科学机器学习和 AI 系统上的项目与实验。",
    siteName: "Kian",
    imageAlt: "由粒子轨迹组成的抽象系统图",
  },
  identity: {
    name: "Kian",
    role: "AI 研究与工程",
  },
  navigation: [
    { label: "作品", href: "#work" },
    { label: "研究", href: "#research" },
    { label: "教育", href: "#journey" },
    { label: "正在做", href: "#now" },
    { label: "联系", href: "#contact" },
  ],
  languageSwitch: {
    label: "EN",
    href: "/en/",
  },
  ui: {
    skipLink: "跳至主要内容",
    menuLabel: "主导航",
    homeLabel: "返回页面顶部",
    languageLabel: "切换到英文页面",
    problemLabel: "问题",
    contributionLabel: "我做的部分",
    toolsLabel: "用到的技术",
    externalLabel: "在新标签页打开",
    sideProjectLabel: "业余项目",
  },
  hero: {
    headline: "让想法在现实中运行",
    lede:
      "我研究 LLM 推理与评测，也把模型、Agent 和后端服务接成应用。",
    principle: "保持好奇，保持思考。",
    primaryCta: { label: "看我的项目", href: "#work" },
    secondaryCta: { label: "找我聊聊", href: "#contact" },
  },
  work: {
    id: "work",
    title: "做过的项目",
    intro: "我喜欢顺着一个问题往下做，直到实验有了结果，代码也有了去处。",
    projects: [
      {
        id: "nutri-flow",
        media: {
          desktop: {
            src: "/images/nutriflow-segmentation.webp",
            alt: "Nutri-flow Web 端的餐图分割结果，标出食物区域与类别",
          },
          mobile: {
            src: "/images/nutriflow-mobile.webp",
            alt: "Nutri-flow 移动端的餐图预览与上传界面",
          },
          caption: "Web 端食物分割与移动端餐图上传。点击可查看完整截图。",
        },
        title: "Nutri-flow",
        descriptor: "从一张餐图到一套完整应用",
        question: "识别出餐盘里的食物之后，接下来还能做什么？",
        overview: [
          "我的毕业设计：从餐图上传、食物分割到营养检索，再结合用户记录生成饮食建议。整套流程已在 Web 与移动端打通。",
        ],
        contribution:
          "我独立完成模型、前后端与部署。在 FoodSeg103 上训练分割模型，以 Swin Transformer 和可学习的多尺度融合提取特征，再用 RabbitMQ 与 LangGraph 串联异步分析。",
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
            label: "查看 GitHub",
            href: "https://github.com/kianbqh/Nutri-flow",
            external: true,
          },
        ],
      },
      {
        id: "jet-pt",
        title: "喷注 pT 重建",
        descriptor: "高背景环境下的喷注 pT 重建",
        question:
          "热背景噪声很强时，机器学习能不能把喷注 pT 重建得更准？",
        overview: [
          "用 PYTHIA6 与模拟热背景构建事件，经 FastJet anti-kT 聚类后，比较 MLP、随机森林、线性回归与面积法背景扣除的响应分布。",
        ],
        contribution:
          "我担任四人团队的项目负责人和共同第一作者，组织研究，参与代码、实验设计、结果图与论文写作。",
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
            label: "查看论文",
            href: "https://doi.org/10.1117/12.3059122",
            external: true,
          },
        ],
      },
      {
        id: "psdiffusion",
        title: "PSDiffusion",
        descriptor: "九种风格的 LoRA 人像实验",
        question:
          "不重新训练整个扩散模型，能不能用 LoRA 生成不同的人像风格？",
        overview: [
          "论文将条件扩散、LoRA 风格适配与 F-ESRGAN 增强串成一套人像生成流程。",
        ],
        contribution:
          "作为三人团队的共同第一作者，我完成了 9 类人像风格的 LoRA 训练、image-to-image 实验与结果整理。",
        technologies: ["Diffusion", "LoRA", "image-to-image", "F-ESRGAN"],
        links: [
          {
            id: "psdiffusion-doi",
            label: "查看论文",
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
      title: "用实验回答问题",
      body:
        "改变一个设置，结果为什么会变？我习惯先明确评测方式，再逐轮记录和比较。",
    },
    note: {
      id: "qwen-ttc",
      period: "2026.03 至 2026.04",
      title: "Qwen2.5：推理预算与解题表现",
      body:
        "和一位德国高校的博士生合作，在 MATH 与 AIME 2024 上探索 Qwen2.5 的采样表现。我用 Slurm 运行集群任务，比较不同推理预算。",
      findings: [
        "这轮探索样本较少，尚未形成稳定结论。",
      ],
    },
  },
  journey: {
    id: "journey",
    title: "教育",
    intro: "",
    entries: [
      {
        id: "swu",
        period: "2022.09 至 2026.07",
        title: "西南大学",
        subtitle: "软件工程工学学士",
        body: "",
      },
      {
        id: "ucsd",
        period: "入学时间待定",
        title: "UC San Diego",
        subtitle: "ECE 硕士项目，已获录取",
        body: "",
      },
    ],
  },
  now: {
    id: "now",
    title: "最近在做什么",
    body:
      "继续做实验、维护项目，也给日常生活写些小工具。",
    threads: [
      {
        id: "llm-inference",
        title: "LLM 推理与评测",
        body: "探索 test-time compute、采样策略与评测设计，比较不同设置的表现。",
      },
      {
        id: "systems",
        title: "模型与应用",
        body: "琢磨服务拆分、异步任务与失败回退，让模型在应用中可靠运行。",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "给家里人用的饮食微信小程序。基础功能已经能用，语音输入和 LLM 辅助的菜谱录入还在开发。",
        link: {
          id: "home-daily-diet-github",
          label: "查看 GitHub",
          href: "https://github.com/kianbqh/home-daily-diet",
          external: true,
        },
      },
    ],
  },
  sideProject: {
    id: "starfall-circuit",
    title: "星烬回路",
    body: "一个六分钟一局的太空肉鸽小游戏，在敌潮中收集强化，撑到最后。",
    attribution: "我独立完成设计与开发，部分实现由 AI 协助。",
    link: {
      id: "starfall-live",
      label: "进入星烬回路",
      href: "https://play.sunnxz.dev",
      external: true,
    },
  },
  contact: {
    id: "contact",
    title: "联系我",
    body: "如果你也在做 LLM 推理与评测、Applied ML 或 Agent 系统，欢迎来信交流。",
    links: [
      {
        id: "email",
        label: "发送邮件",
        href: "mailto:kianbqh@gmail.com",
        external: false,
      },
      {
        id: "github",
        label: "访问 GitHub",
        href: "https://github.com/kianbqh",
        external: true,
      },
    ],
  },
  legal: {
    copyright: "© 2026 Kian",
    license: "代码采用 MIT 许可，个人文案与项目素材保留所有权利。",
  },
} satisfies SiteContent;
