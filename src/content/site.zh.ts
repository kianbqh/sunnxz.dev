import type { SiteContent } from "./types";

export const siteZh = {
  locale: "zh",
  lang: "zh-CN",
  canonical: "https://www.sunnxz.dev/",
  metadata: {
    title: "包启涵 | AI 研究与工程",
    description:
      "包启涵的个人主页，记录我在 LLM 推理与评测、科学机器学习和 AI 系统上的项目与实验。",
    siteName: "包启涵",
    imageAlt: "由粒子轨迹组成的抽象系统图",
  },
  identity: {
    name: "包启涵",
    role: "AI 研究与工程",
  },
  navigation: [
    { label: "作品", href: "#work" },
    { label: "研究", href: "#research" },
    { label: "经历", href: "#journey" },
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
    languageLabel: "切换到英文页面",
    conceptCaption: "页面概念图，与实验结果无关",
    problemLabel: "问题",
    contributionLabel: "我做的部分",
    toolsLabel: "用到的技术",
    externalLabel: "在新标签页打开",
    sideProjectLabel: "业余项目",
  },
  hero: {
    headline: "把研究做成系统",
    lede:
      "我主要做 LLM 推理与评测，也会动手把视觉模型、Agent 和后端服务接进完整应用。",
    principle: "保持好奇，保持思考。",
    primaryCta: { label: "看我的项目", href: "#work" },
    secondaryCta: { label: "找我聊聊", href: "#contact" },
  },
  work: {
    id: "work",
    title: "做过的项目",
    intro:
      "这里放了三个项目：一个毕业设计和两项合作研究。具体实现和实验结果可以看 GitHub 与论文。",
    projects: [
      {
        id: "nutri-flow",
        title: "Nutri-flow",
        descriptor: "从一张餐图到一套完整应用",
        question: "识别出餐盘里的食物之后，接下来还能做什么？",
        overview: [
          "Nutri-flow 是我的毕业设计。我从 FoodSeg103 语义分割开始，后来加入营养检索、用户记忆和 Agent 工作流，也完成了 Web 端、移动端和部署。",
          "目前的原型会先对餐图做食物分割和营养检索，再结合用户记录生成日常饮食建议。营养估算只作粗略参考，不提供医疗建议。",
        ],
        contribution:
          "模型和应用都由我独立完成。分割模型采用预训练 Swin Transformer 和可学习的多尺度融合；异步任务由 RabbitMQ 处理，有状态工作流用 LangGraph 组织。",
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
          "我们用 PYTHIA6 hard-jet events 和模拟热背景构建数据，再通过 FastJet anti-kT 完成喷注聚类。",
          "我们随后比较了 MLP、随机森林、线性回归和 area-based subtraction 的响应分布。数据来自 Monte Carlo 模拟，不是真实碰撞数据。论文题目沿用 jet energy，但模型实际预测的是喷注 pT。",
        ],
        contribution:
          "这是一个四人项目，我担任项目负责人和共同第一作者，负责推进研究，并参与代码、实验设计、结果图和论文写作。",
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
          "我在预训练扩散模型上训练了 9 类人像风格 LoRA，并完成 image-to-image 生成实验。",
          "论文还包含条件扩散与 F-ESRGAN 高分辨率增强，这两部分属于团队整体工作。",
        ],
        contribution:
          "我在三人团队中担任共同第一作者，主要负责 LoRA 训练、生成实验和相关结果整理。",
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
      title: "先把实验记录做好",
      body:
        "我会先把问题和评测方式定清楚，再把每轮实验留好记录。样本量不够时，就不急着下结论。",
    },
    note: {
      id: "qwen-ttc",
      period: "2026.03 至 2026.04",
      title: "一次没有写成论文的 test-time compute 实验",
      body:
        "2026 年春天，我和一位德国高校的博士生一起，用 Qwen2.5 在 MATH 与 AIME 2024 上做过一轮小规模采样实验。我负责用 Slurm 跑集群任务，比较不同推理预算下的表现。",
      findings: [
        "这次只做到小样本探索，样本量不足以得出稳定结论，最后没有论文或公开结果。",
        "具体 checkpoint 和完整实验记录后来没能恢复。以后再做类似实验，我会先固定评测口径，把每轮结果留档，再决定要不要增加算力。",
      ],
    },
  },
  journey: {
    id: "journey",
    title: "经历与教育",
    intro:
      "我在西南大学读完软件工程本科，也参加过一次校企毕业实训；接下来的入学时间还没确定。",
    entries: [
      {
        id: "swu",
        period: "2022.09 至 2026.07",
        title: "西南大学",
        subtitle: "软件工程工学学士",
        body: "2026 年 7 月毕业。",
      },
      {
        id: "chinasoft",
        period: "2025.03 至 2025.05",
        title: "重庆中软卓越信息技术有限公司",
        subtitle: "校企毕业实训",
        body:
          "在六人团队中担任项目经理兼智能体设计负责人，负责拆分任务、协调进度，并设计基于 MaxKB 的智能家居 Agent/RAG 工作流和工具路由。",
      },
      {
        id: "ucsd",
        period: "入学时间待定",
        title: "UC San Diego",
        subtitle: "ECE 硕士项目录取",
        body: "已经拿到 ECE 硕士项目录取，入学时间还在安排中。",
      },
    ],
  },
  now: {
    id: "now",
    title: "最近在做什么",
    body:
      "最近主要在看 LLM 推理与评测，也在整理以前的项目，同时给家里人做一个饮食记录小程序。",
    threads: [
      {
        id: "llm-inference",
        title: "LLM 推理与评测",
        body: "在看 test-time compute、采样策略和评测设计，尤其关心不同设置该怎么比较。",
      },
      {
        id: "systems",
        title: "模型进入系统",
        body: "继续琢磨模型接进应用后的问题：服务怎么拆、异步任务怎么排、模型调用失败后怎么办。",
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
    body: "一个关于轨道、能量与选择的交互小作品。",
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
    copyright: "© 2026 包启涵",
    license: "代码采用 MIT 许可，个人文案与项目素材保留所有权利。",
  },
} satisfies SiteContent;
