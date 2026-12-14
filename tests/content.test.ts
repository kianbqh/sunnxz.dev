import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import { siteEn } from "../src/content/site.en";
import { siteZh } from "../src/content/site.zh";
import { projectIds, sectionIds } from "../src/content/types";

const forbiddenDashes = /[\u2013\u2014]/u;
const sensitiveTerms = [
  "refused",
  "production-ready",
  "Qihan_Bao_经历事实库",
  "tel:",
  "C:\\Users\\",
  "G:\\",
];

describe("localized content contracts", () => {
  it("uses Kian as the shared public identity", async () => {
    const sources = await Promise.all([
      readFile("src/content/site.zh.ts", "utf8"),
      readFile("src/content/site.en.ts", "utf8"),
    ]);

    for (const source of sources) {
      expect(source).not.toContain("Qihan Bao");
      expect(source).not.toContain("包启涵");
    }

    expect(siteZh.identity.name).toBe("Kian");
    expect(siteEn.identity.name).toBe("Kian");
  });

  it("keeps only the language-entry Chinese text on the English page", () => {
    const serialized = JSON.stringify(siteEn);
    const chineseRuns = serialized.match(/[\u3400-\u9fff]+/gu) ?? [];
    expect([...new Set(chineseRuns)]).toEqual(["中文"]);
  });

  it("keeps stable sections across locales", () => {
    const zhSections = [
      siteZh.work.id,
      siteZh.research.id,
      siteZh.journey.id,
      siteZh.now.id,
      siteZh.contact.id,
    ];
    const enSections = [
      siteEn.work.id,
      siteEn.research.id,
      siteEn.journey.id,
      siteEn.now.id,
      siteEn.contact.id,
    ];

    expect(zhSections).toEqual(sectionIds);
    expect(enSections).toEqual(sectionIds);
  });

  it("keeps education entries aligned across locales", () => {
    const zhEntries = siteZh.journey.entries.map(({ id }) => id);
    const enEntries = siteEn.journey.entries.map(({ id }) => id);

    expect(zhEntries).toEqual(["swu", "ucsd"]);
    expect(enEntries).toEqual(zhEntries);
    expect(siteEn.journey.entries[0]?.title).toBe(
      "Southwest University, China",
    );
    expect(siteZh.journey.entries.find(({ id }) => id === "ucsd")?.body).toBe(
      "机器学习与数据科学方向（MLDS）",
    );
    expect(siteEn.journey.entries.find(({ id }) => id === "ucsd")?.body).toBe(
      "Machine Learning and Data Science Track",
    );
  });

  it("labels project disclosures as technical details in both languages", () => {
    expect(siteZh.ui.contributionLabel).toBe("技术细节");
    expect(siteEn.ui.contributionLabel).toBe("Technical details");
  });

  it("presents the same interests in each introduction and page description", () => {
    for (const [site, interests] of [
      [siteZh, "对 RSI、后训练和软件系统感兴趣"],
      [siteEn, "My interests include RSI, post-training, and software systems"],
    ] as const) {
      expect(site.hero.lede[0]).toContain("UC San Diego");
      expect(site.hero.lede[1]).toContain(interests);
      expect(site.metadata.description).toContain(interests);
    }
  });

  it("keeps project ids and evidence links aligned", () => {
    const zhProjects = siteZh.work.projects.map(({ id, links }) => ({
      id,
      links: links.map((link) => link.href),
    }));
    const enProjects = siteEn.work.projects.map(({ id, links }) => ({
      id,
      links: links.map((link) => link.href),
    }));

    expect(zhProjects.map((project) => project.id)).toEqual(projectIds);
    expect(enProjects).toEqual(zhProjects);
  });

  it("uses the same real Nutri-flow screenshots with localized descriptions", () => {
    const zhMedia = siteZh.work.projects[0].media;
    const enMedia = siteEn.work.projects[0].media;

    if (!zhMedia || !enMedia) {
      throw new Error("Nutri-flow screenshots must be present in both locales");
    }

    expect(zhMedia.desktop.src).toBe("/images/nutriflow-segmentation.webp");
    expect(zhMedia.mobile.src).toBe("/images/nutriflow-mobile.webp");
    expect(enMedia.desktop.src).toBe(zhMedia.desktop.src);
    expect(enMedia.mobile.src).toBe(zhMedia.mobile.src);
    expect(enMedia.desktop.alt).not.toBe(zhMedia.desktop.alt);
    expect(enMedia.mobile.alt).not.toBe(zhMedia.mobile.alt);

    for (const media of [zhMedia, enMedia]) {
      expect(media.desktop.alt.trim().length).toBeGreaterThan(0);
      expect(media.mobile.alt.trim().length).toBeGreaterThan(0);
      expect(media.caption.trim().length).toBeGreaterThan(0);
    }
  });

  it("keeps game copy focused on gameplay without an attribution paragraph", () => {
    for (const content of [siteZh, siteEn]) {
      expect(content.sideProject).not.toHaveProperty("attribution");
      expect(content.sideProject.link.href).toBe("https://play.sunnxz.dev");
    }
    expect(siteZh.sideProject.body).toContain("肉鸽");
    expect(siteEn.sideProject.body).toContain("roguelite");
  });

  it("contains no forbidden punctuation or sensitive terms", () => {
    const serialized = `${JSON.stringify(siteZh)}\n${JSON.stringify(siteEn)}`;
    expect(serialized).not.toMatch(forbiddenDashes);

    for (const term of sensitiveTerms) {
      expect(serialized.toLowerCase()).not.toContain(term.toLowerCase());
    }

    expect(serialized).not.toMatch(/(?:^|\D)1[3-9]\d{9}(?:\D|$)/u);
  });
});
