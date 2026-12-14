import type { SiteContent } from "./types";

export const siteZh = {
  locale: "zh",
  lang: "zh-CN",
  canonical: "https://www.sunnxz.dev/",
  metadata: {
    title: "Kian | 个人主页",
    description:
      "我是 Kian，在 UC San Diego 攻读电气与计算机工程硕士学位，对 RSI、后训练和软件系统感兴趣。这里收录了我的项目、论文和实验记录。",
    siteName: "Kian",
    imageAlt: "海岸边的旅人仰望一头飞过落日的座头鲸",
  },
  identity: {
    name: "Kian",
    role: "UC San Diego 电气与计算机工程硕士在读",
  },
  navigation: [
    { label: "作品", href: "#work" },
    { label: "研究", href: "#research" },
    { label: "教育", href: "#journey" },
    { label: "近况", href: "#now" },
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
    contributionLabel: "技术细节",
    toolsLabel: "用到的技术",
    externalLabel: "在新标签页打开",
    sideProjectLabel: "业余项目",
  },
  hero: {
    greeting: "你好，我是",
    lede: [
      "我在 UC San Diego 攻读 ECE 硕士学位，",
      "对 RSI、后训练和软件系统感兴趣。",
    ],
    primaryCta: { label: "看看作品", href: "#work" },
    secondaryCta: { label: "联系我", href: "#contact" },
  },
  work: {
    id: "work",
    title: "精选作品",
    intro: "两个软件项目，以及两篇我以共同第一作者身份发表的论文。",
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
          caption: "两张截图来自不同餐次，分别展示 Web 端分割与移动端上传。点击可查看完整截图。",
        },
        title: "Nutri-flow",
        descriptor: "毕业设计 · Web 与移动应用",
        question: "拍下这一餐，下一餐吃什么？",
        overview: [
          "上传照片后，Nutri-flow 会在图中标出每种食物，查找营养信息，再结合以往的饮食记录给出建议。",
          "有次验收，模型把晚餐里的一样食物认成了糖果，给出的建议也跟着变成了「少吃糖果」。",
        ],
        contribution:
          "我独立完成了模型训练、前后端开发和部署。食物分割模型在 FoodSeg103 上训练，学习融合 Swin Transformer 提取的多尺度特征。餐图上传后，RabbitMQ 和 LangGraph 串起后续的异步分析流程。",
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
        id: "sentinel",
        title: "Sentinel",
        descriptor: "从风险评分到人工复核",
        question: "数据库恢复后，同一条告警会生成两个案件吗？",
        overview: [
          "在本地回放的 10,000 笔交易中，每笔都得到一个评分。另一次故障演练里，我停掉 PostgreSQL，发送 21 条合成消息，其中一条重复。",
        ],
        contribution:
          "我用 Kafka 连接风险评分和人工复核两个环节。数据库恢复后，我核对了建案记录。20 条不同的告警各生成了一个案件，重复的那条没有再次建案。",
        technologies: ["Kafka", "Spark", "PostgreSQL"],
        links: [
          {
            id: "sentinel-github",
            label: "查看回放与演练记录",
            href: "https://github.com/kianbqh/sentinel-risk-platform",
            external: true,
          },
        ],
      },
      {
        id: "objective-testing",
        title: "VAE 与扩散模型",
        descriptor: "ECE 285 课程项目",
        question: "模型能还原手写数字，为什么自己写出来的却是一片灰？",
        overview: [
          "在 MNIST 对照实验中，去掉 KL 项的 VAE 仍能重建输入，但从标准正态分布采样时，生成的数字变成了模糊的纹理。",
        ],
        contribution:
          "我们分别检查重建图像和随机样本，再用独立实现的损失公式核对训练代码的输出和梯度。",
        technologies: ["MNIST", "VAE", "DDPM"],
        links: [
          {
            id: "objective-testing-github",
            label: "查看实验记录",
            href: "https://github.com/kianbqh/ece285-objective-testing",
            external: true,
          },
        ],
      },
      {
        id: "jet-pt",
        title: "喷注 pT 重建",
        descriptor: "粒子物理 · SPIE 2025",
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
        descriptor: "人像生成 · IEEE ICDSCA 2024",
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
      title: "研究笔记",
      body: "改一个设置，看看模型的表现会怎么变。",
    },
    note: {
      id: "qwen-ttc",
      period: "2026.03 至 2026.04",
      title: "给 Qwen2.5 更多推理预算，数学题就能答得更好吗？",
      body:
        "我和一位德国高校的博士生合作，用 Slurm 在集群上运行 Qwen2.5，比较不同推理预算下模型在 MATH 和 AIME 2024 上的解题表现。",
      findings: [
        "那次实验的样本量较小，结果不足以得出稳定结论。",
      ],
    },
  },
  journey: {
    id: "journey",
    title: "教育经历",
    intro: "",
    entries: [
      {
        id: "swu",
        period: "2022 年 9 月至 2026 年 7 月",
        title: "西南大学",
        subtitle: "软件工程工学学士",
        body: "",
      },
      {
        id: "ucsd",
        period: "2026 年 9 月至今",
        title: "UC San Diego",
        subtitle: "电气与计算机工程（ECE）硕士在读",
        body: "机器学习与数据科学方向（MLDS）",
      },
    ],
  },
  now: {
    id: "now",
    title: "最近在做什么",
    body: "最近我在做后端故障演练，也给家人写了一个点菜小程序。",
    threads: [
      {
        id: "systems",
        title: "故障恢复与幂等性",
        body: "我在数据库离线期间发送一批消息，故意把其中一条发两次。数据库恢复后，我逐条核对记录，检查有没有漏写或重复写入。",
      },
      {
        id: "home-daily-diet",
        title: "home-daily-diet",
        body:
          "家人可以在微信里口述一道菜的做法，核对 AI 整理的食谱草稿后，就能存入共享菜谱。",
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
    body:
      "我给这款太空肉鸽加入了超频专精，每局可独立加点三次。冲刺穿过弹幕触发超频后，可以保留射速加成，也可以按 Q 消耗剩余时间，释放星爆清除附近的敌弹。",
    link: {
      id: "starfall-live",
      label: "进入星烬回路",
      href: "https://play.sunnxz.dev",
      external: true,
    },
  },
  contact: {
    id: "contact",
    title: "来聊聊吧",
    body: "想一起做个项目、聊聊新点子，或是打个招呼，都欢迎给我写信。",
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
