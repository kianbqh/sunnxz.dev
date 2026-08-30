import type { SiteContent } from "./types";

export const siteZh = {
  locale: "zh",
  lang: "zh-CN",
  canonical: "https://www.sunnxz.dev/",
  metadata: {
    title: "包启涵 | AI 研究工程与系统",
    description:
      "包启涵的个人主页，记录 LLM 推理与评测、科学机器学习、生成模型实验，以及把研究做成系统的项目。",
    siteName: "包启涵",
    imageAlt: "粒子轨迹汇入多层系统的概念视觉",
  },
  identity: {
    name: "包启涵",
    role: "AI 研究工程师",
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
    conceptCaption: "概念视觉，不代表实验数据",
    problemLabel: "问题",
    contributionLabel: "个人贡献",
    boundaryLabel: "边界",
    toolsLabel: "实现线索",
    externalLabel: "在新标签页打开",
    sideProjectLabel: "兴趣侧项目",
  },
  hero: {
    headline: "在模型与真实世界之间",
    lede:
      "我关注 LLM 推理与评测，也把视觉模型、Agent 与后端工程连接成可运行、可审视的系统。",
    principle: "保持好奇，保持思考。",
    primaryCta: { label: "看精选作品", href: "#work" },
    secondaryCta: { label: "聊聊研究与系统", href: "#contact" },
  },
  work: {
    id: "work",
    title: "精选作品",
    intro:
      "模型只是起点。我更关心个人具体做了什么，系统怎样落地，以及证据能够支持怎样的结论。",
    projects: [
      {
        id: "nutri-flow",
        title: "Nutri-flow",
        descriptor: "从视觉模型到完整系统",
        question: "识别一张餐图之后，模型结果怎样变成能被真实使用的反馈？",
        overview: [
          "我从 FoodSeg103 语义分割出发，独立完成模型训练、异步分析链路、Agent 工作流、Web 与移动端以及部署。",
          "系统将分割结果与营养检索和用户记忆汇合，再生成带规则降级路径的建议。",
        ],
        contribution:
          "模型、Agent、后端、前端与部署均由我独立完成。实现包含预训练 Swin Transformer、可学习多尺度融合、RabbitMQ 异步任务，以及基于 LangGraph 的有状态工作流。",
        boundary:
          "这是毕业设计与受控演示系统。营养估算只提供粗略参考，不是医疗工具。",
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
        descriptor: "科学机器学习与实验评测",
        question:
          "在高背景噪声中，机器学习能否改善喷注横动量重建的响应分布？",
        overview: [
          "研究使用 PYTHIA6 hard-jet events 与模拟热背景构建数据，通过 FastJet anti-kT 完成喷注聚类。",
          "实验比较 MLP、随机森林、线性回归与 area-based subtraction。",
        ],
        contribution:
          "作为四人团队项目负责人和共同第一作者，我统筹研究推进，并深度参与代码、实验设计、结果图绘制与论文写作。",
        boundary:
          "实验基于 Monte Carlo 模拟，不代表在真实碰撞数据上的验证。论文正式题名沿用 jet energy，项目叙事使用实际预测目标喷注横动量。",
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
        descriptor: "LoRA 风格适配实验",
        question:
          "怎样在不重新训练基础扩散模型的前提下，探索不同人像风格的适配效果？",
        overview: [
          "我在预训练扩散模型上开展 9 类风格 LoRA 训练与 image-to-image 生成实验。",
          "论文整体系统还包含条件扩散与 F-ESRGAN 高分辨率增强。",
        ],
        contribution:
          "作为三人论文团队共同第一作者，我主要负责 LoRA 训练和生成人像实验。",
        boundary:
          "LoRA 实验是我的已确认个人贡献。F-ESRGAN 与论文整体架构不能直接归为我的独立实现。",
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
      title: "研究不是把结果说满",
      body:
        "我更在意问题是否定义清楚，评测能否复查，以及结论的强度是否与证据匹配。成功的实验值得呈现，负结果、限制和停止条件也值得保留。",
    },
    note: {
      id: "qwen-ttc",
      period: "2026.03 至 2026.04",
      title: "一次没有长成论文的 test-time compute 探索",
      body:
        "我曾与一位德国高校博士合作，使用 Qwen2.5 在 MATH 与 AIME 2024 上进行小规模采样实验，并通过 Slurm 管理集群任务，观察不同推理预算下的表现。",
      findings: [
        "先让评测口径和实验记录可复查，再扩大计算预算。",
        "当样本不足时，停止强化结论也是研究判断的一部分。",
      ],
      boundary:
        "项目只完成小样本探索，没有形成成熟结论或公开成果。具体模型规格与完整实验记录未能恢复，因此不将它表述为 scaling law 或系统性训练经验。",
    },
  },
  journey: {
    id: "journey",
    title: "经历与教育",
    intro: "几段经历共同塑造了我对模型、实验和系统边界的理解。",
    entries: [
      {
        id: "swu",
        period: "2022.09 至 2026.07",
        title: "西南大学",
        subtitle: "软件工程工学学士",
        body: "已完成本科学习并正式毕业。",
      },
      {
        id: "chinasoft",
        period: "2025.03 至 2025.05",
        title: "重庆中软卓越信息技术有限公司",
        subtitle: "校企毕业实训",
        body:
          "在六人团队中担任项目经理兼智能体设计负责人，负责工作拆解、协作推进，以及基于 MaxKB 的智能家居 Agent/RAG 工作流和工具路由设计。",
      },
      {
        id: "ucsd",
        period: "入学时间待定",
        title: "UC San Diego",
        subtitle: "ECE 硕士项目录取",
        body: "已获 ECE 硕士项目录取，入学时间待定。",
      },
    ],
  },
  now: {
    id: "now",
    title: "现在，我在把推理问题和系统问题放到同一张桌上",
    body:
      "当前关注 LLM 推理、评测与系统实现，同时持续维护已经完成的项目，并为家庭自用工具探索更自然的结构化录入方式。",
    threads: [
      {
        id: "llm-inference",
        title: "LLM 推理与评测",
        body: "关注测试时计算、采样策略，以及能够被复查的评测设计。",
      },
      {
        id: "systems",
        title: "模型进入系统",
        body: "关注模型服务、异步任务、失败降级和真实使用边界。",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "一个仅供本人家庭使用的饮食微信小程序。基础系统已经实现，语音输入与 LLM 结构化菜谱录入仍在开发中。",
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
    body: "一个关于轨道、能量与选择的交互式小作品。",
    attribution: "独立设计与开发，AI 辅助实现。",
    link: {
      id: "starfall-live",
      label: "进入星烬回路",
      href: "https://play.sunnxz.dev",
      external: true,
    },
  },
  contact: {
    id: "contact",
    title: "如果你也在研究模型如何走向真实系统，我们可以聊聊",
    body: "欢迎交流 LLM 推理与评测、Applied ML、Agent 系统和研究工程。",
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
