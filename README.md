# sunnxz.dev

包启涵的双语个人主页。中文位于 `/`，英文位于 `/en/`。两套内容独立维护，
共享项目 ID、证据链接和公共锚点。

## Local development

Requirements:

- Node.js 24
- pnpm 11.19.0

Commands:

```bash
pnpm install
pnpm dev
pnpm check
pnpm test:e2e
```

The production build is a static export in `out/`.

## Content safety

`Qihan_Bao_经历事实库.md` is a private source-of-truth file. It is named
explicitly in `.gitignore` and must never enter Git, client code, or build
artifacts.

The Chinese page is mechanically tested to ensure the English name does not
appear in its HTML, metadata, Open Graph copy, or structured data.

## Cloudflare Pages

Use Git integration with these settings:

- Production branch: `main`
- Build command: `pnpm build`
- Output directory: `out`
- Environment variable: `PNPM_VERSION=11.19.0`

Web Analytics should normally be enabled from the Pages Metrics panel. The
optional `NEXT_PUBLIC_CF_ANALYTICS_TOKEN` path exists for manual beacon setup,
but do not enable both methods.

For a Name.com managed subdomain, first deploy the Pages project and associate
`www.sunnxz.dev` inside Pages. Only then change the external `www` CNAME to the
assigned `<project>.pages.dev` hostname. Do not change the apex, `nutriflow`,
`play`, or any unrelated record during the first release.

## Rights

Source code is licensed under [MIT](./LICENSE). Personal copy and assets follow
[CONTENT_LICENSE.md](./CONTENT_LICENSE.md).
