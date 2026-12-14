import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const out = path.join(root, "out");

async function read(relativePath) {
  return readFile(path.join(out, relativePath), "utf8");
}

async function walk(directory, base = directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const files = await Promise.all(
    entries.map(async (entry) => {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        return walk(absolute, base);
      }
      return path.relative(base, absolute).replaceAll("\\", "/");
    }),
  );
  return files.flat();
}

async function readPagePayload(htmlPath, extraFiles = []) {
  const html = await read(htmlPath);
  const scripts = [...html.matchAll(/<script[^>]+src="([^"]+\.js[^"]*)"/gu)]
    .map((match) => match[1].split("?")[0].replace(/^\//u, ""));
  const contentPayloads = await Promise.all(extraFiles.map((file) => read(file)));
  const scriptPayloads = await Promise.all(
    [...new Set(scripts)].map((file) => read(file)),
  );
  const contentPayload = [html, ...contentPayloads].join("\n");
  return {
    html,
    contentPayload,
    payload: [contentPayload, ...scriptPayloads].join("\n"),
  };
}

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

const zh = await readPagePayload("index.html", [
  "index.txt",
  "__next._full.txt",
]);
const en = await readPagePayload("en/index.html", ["en/index.txt"]);
const notFound = await readPagePayload("404.html");
for (const path of ["index.html", "en/index.html", "classic/index.html", "en/classic/index.html"]) {
  const html = await read(path);
  assert(!/data-motion-toggle|暂停动效|pause motion/i.test(html), path + " still offers a motion toggle");
  assert(
    !/LLM 推理与评测|大模型的?推理与评测|LLM inference and evaluation|llm-inference|test-time compute/iu.test(html),
    path + " describes an old research focus as current",
  );
}
const zhPayload = zh.payload;
const enPayload = en.payload;
const routePayload = `${zh.contentPayload}\n${en.contentPayload}`;
const localPathPattern = /(?:C|G):[\\/][^\\/"'<>\s]/iu;

for (const [locale, payload] of [
  ["Chinese", zhPayload],
  ["English", enPayload],
  ["Not found", notFound.payload],
]) {
  assert(payload.includes("Kian"), `${locale} export is missing the public name`);
  assert(!payload.includes("Qihan Bao"), `${locale} export contains the former name`);
  assert(!payload.includes("包启涵"), `${locale} export contains the former Chinese name`);
}
const notFoundRobots = [
  ...notFound.html.matchAll(/<meta\s+name="robots"\s+content="([^"]*)"[^>]*>/gu),
];
assert(
  notFoundRobots.length === 1 &&
    /(?:^|,\s*)noindex(?:\s*,|$)/iu.test(notFoundRobots[0][1]),
  "404 export must contain exactly one noindex robots directive",
);
assert(
  zhPayload.includes('<html lang="zh-CN"'),
  "Chinese export has the wrong html lang",
);
assert(
  enPayload.includes('<html lang="en"'),
  "English export has the wrong html lang",
);
assert(
  zh.html.includes('hrefLang="x-default"'),
  "Chinese export is missing x-default",
);
assert(
  zh.html.includes('rel="canonical" href="https://www.sunnxz.dev/"'),
  "Chinese export has the wrong canonical URL",
);
assert(
  en.html.includes('rel="canonical" href="https://www.sunnxz.dev/en/"'),
  "English export is missing its canonical URL",
);
for (const page of [zh.html, en.html]) {
  for (const locale of ["zh-CN", "en", "x-default"]) {
    assert(
      page.includes(`hrefLang="${locale}"`),
      `Export is missing ${locale} hreflang`,
    );
  }
}
assert(
  zh.html.includes('property="og:title"') &&
    zh.html.includes('content="Kian'),
  "Chinese export is missing localized Open Graph metadata",
);
assert(
  en.html.includes('property="og:title"') &&
    en.html.includes('content="Kian'),
  "English export is missing localized Open Graph metadata",
);
assert(
  zh.html.includes('"@type":"Person"') &&
    zh.html.includes('"name":"Kian"'),
  "Chinese export is missing localized Person JSON-LD",
);
assert(
  en.html.includes('"@type":"Person"') &&
    en.html.includes('"name":"Kian"'),
  "English export is missing localized Person JSON-LD",
);

const forbidden = [
  /[\u2013\u2014]/u,
  /\brefused\b/iu,
  /\bgap\b/iu,
  /production-ready/iu,
  /Qihan_Bao_经历事实库/u,
  localPathPattern,
  /tel:/iu,
  /(?:^|\D)1[3-9]\d{9}(?:\D|$)/u,
];

for (const caption of [
  "页面概念图，与实验结果无关",
  "Illustration; not experimental data.",
]) {
  assert(!routePayload.includes(caption), `Export contains removed caption: ${caption}`);
}

for (const pattern of forbidden) {
  assert(!pattern.test(routePayload), `Export matched forbidden pattern: ${pattern}`);
}

const exportFiles = await walk(out);
for (const expected of [
  "_headers",
  "robots.txt",
  "sitemap.xml",
  "images/coast-day.webp",
  "images/coast-day-mobile.webp",
  "images/coast-night.webp",
  "images/coast-night-mobile.webp",
  "images/pier-sunset.webp",
  "images/jet-pt.webp",
  "images/psdiffusion.webp",
  "images/ddpm-offset.png",
  "images/starfall-circuit.webp",
  "images/starfall-gameplay.webp",
  "images/og-coast.jpg",
  "images/hero-system-mobile.webp",
  "images/hero-system-desktop.webp",
  "images/trefoil.webp",
  "images/nutriflow-segmentation.webp",
  "images/nutriflow-mobile.webp",
  "404.html",
]) {
  assert(exportFiles.includes(expected), `Export is missing ${expected}`);
}

assert(
  !exportFiles.some((file) => file.includes("Qihan_Bao_经历事实库")),
  "Private fact library was copied into the export",
);

const textExtensions = new Set([".css", ".html", ".js", ".json", ".txt", ".xml"]);
const textFiles = exportFiles.filter(
  (file) => textExtensions.has(path.extname(file)) || file === "_headers",
);
const exportText = (
  await Promise.all(textFiles.map((file) => read(file)))
).join("\n");
// CSS Modules can rename the browser's "root" snapshot in production builds.
for (const layer of ["old", "new"]) {
  const selector = `::view-transition-${layer}`;
  assert(
    exportText.includes(`${selector}(*)`) || exportText.includes(`${selector}(root)`),
    `Theme transition no longer targets the ${layer} page snapshot`,
  );
}
assert(
  !exportText.includes("Qihan_Bao_经历事实库") &&
    !localPathPattern.test(exportText),
  "Export contains a private filename or local path",
);

const robots = await read("robots.txt");
assert(robots.includes("User-agent: *"), "robots.txt has no user-agent rule");
assert(robots.includes("Allow: /"), "robots.txt does not allow the site");
assert(
  robots.includes("Sitemap: https://www.sunnxz.dev/sitemap.xml"),
  "robots.txt has the wrong sitemap URL",
);

const sitemap = await read("sitemap.xml");
for (const required of [
  "https://www.sunnxz.dev/",
  "https://www.sunnxz.dev/en/",
  'hreflang="zh-CN"',
  'hreflang="en"',
  'hreflang="x-default"',
]) {
  assert(sitemap.includes(required), `sitemap.xml is missing ${required}`);
}

const headers = await read("_headers");
for (const required of [
  "Content-Security-Policy:",
  "Cross-Origin-Opener-Policy: same-origin",
  "Permissions-Policy:",
  "Strict-Transport-Security:",
  "X-Content-Type-Options: nosniff",
  "X-Frame-Options: DENY",
]) {
  assert(headers.includes(required), `_headers is missing ${required}`);
}

console.log("Static export audit passed.");
