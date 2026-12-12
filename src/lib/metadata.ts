import type { Metadata } from "next";

import type { SiteContent } from "@/content/types";

const siteUrl = "https://www.sunnxz.dev";

export function buildMetadata(content: SiteContent): Metadata {
  return {
    metadataBase: new URL(siteUrl),
    title: content.metadata.title,
    description: content.metadata.description,
    applicationName: content.metadata.siteName,
    authors: [{ name: content.identity.name, url: content.canonical }],
    creator: content.identity.name,
    publisher: content.identity.name,
    alternates: {
      canonical: content.canonical,
      languages: {
        "zh-CN": `${siteUrl}/`,
        en: `${siteUrl}/en/`,
        "x-default": `${siteUrl}/`,
      },
    },
    openGraph: {
      type: "website",
      locale: content.lang === "zh-CN" ? "zh_CN" : "en_US",
      url: content.canonical,
      siteName: content.metadata.siteName,
      title: content.metadata.title,
      description: content.metadata.description,
      images: [
        {
          url: "/images/og-system.jpg",
          width: 1200,
          height: 630,
          alt: content.metadata.imageAlt,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.description,
      images: [
        {
          url: "/images/og-system.jpg",
          alt: content.metadata.imageAlt,
        },
      ],
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export function buildStructuredData(content: SiteContent) {
  const knowsAbout =
    content.locale === "zh"
      ? [
          "LLM 推理与评测",
          "科学机器学习",
          "生成模型",
          "AI 系统工程",
        ]
      : [
          "LLM inference and evaluation",
          "Scientific machine learning",
          "Generative models",
          "AI systems engineering",
        ];

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${content.canonical}#website`,
        name: content.metadata.siteName,
        url: content.canonical,
        inLanguage: content.lang,
      },
      {
        "@type": "Person",
        "@id": `${content.canonical}#person`,
        name: content.identity.name,
        url: content.canonical,
        affiliation: { "@type": "CollegeOrUniversity", name: "University of California San Diego" },
        description: content.hero.lede,
        email: "mailto:kianbqh@gmail.com",
        sameAs: ["https://github.com/kianbqh"],
        knowsAbout,
      },
    ],
  };
}
