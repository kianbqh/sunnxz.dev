# sunnxz.dev

Kian 的双语个人网站，收录软件项目、机器学习实验和最近在做的事。

**[访问中文站](https://www.sunnxz.dev/)** · **[Read in English](https://www.sunnxz.dev/en/)**

[![中文主页，一头座头鲸从海上的落日前飞过](docs/readme/coast.webp)](https://www.sunnxz.dev/)

## 飞鲸与海岸

首屏可以在落日和极光之间切换。移动鼠标或轻触星空可以画出短暂的星座。桌面和手机各自使用独立的构图。教育经历里的海岸随首屏一起变换日夜。

点击飞鲸或「探索作品星图」打开总览。点选星星可以在餐盘示意图中点选食材、回放数据库恢复后的消息去重，或对比同一种子下的 DDPM 样本。喷注、人像和《星烬回路》的飞船是可旋转的三维示意模型。用鼠标或手指拖动，也可以用方向键旋转，按 Home 复位，按 Esc 返回主页。模型在打开星图后按需加载。

![作品星图中的座头鲸和六颗项目星](docs/readme/atlas.webp)

[《星烬回路》](https://play.sunnxz.dev/)的展示区提供晨弧首页与超频实战两张截图。星图里的飞船可切换巡航、超频与星爆三种状态。

导航栏保留了[经典中文版](https://www.sunnxz.dev/classic/)和[经典英文版](https://www.sunnxz.dev/en/classic/)的入口。切换语言或版本时会保留当前章节。

在 [Sentinel 回放](https://www.sunnxz.dev/#work) 中，可以检查 PostgreSQL 停机和恢复期间的 Kafka 偏移量。在 [ECE 285 实验](https://www.sunnxz.dev/#research) 中，可以切换检查方法，比较 8 种人为植入的训练目标错误。两项演示均使用公开记录中的固定数值，原始数据链接在对应图表下方。

[近况](https://www.sunnxz.dev/#now)中的三维点云可拖动或用方向键旋转，按 Home 键复位。

## 关于这个网站

- **双语内容**：中文位于 `/`，英文位于 `/en/`，共用页面结构，各自维护文案与元信息。
- **项目与研究**：通过案例、界面图片和外部资料，串联做过的项目与正在探索的问题。
- **响应式布局**：针对手机、平板和桌面组织不同的阅读节奏。
- **动效**遵循系统的减少动态效果设置。粒子进入视野后短暂播放，随后自动淡出。
- **静态部署**：构建生成完整的静态站点，适合部署到 Cloudflare Pages 等静态托管服务。

## 本地运行

需要 **Node.js 24** 和 **pnpm 11.19.0**，版本约定见 [package.json](package.json)。

```bash
git clone https://github.com/kianbqh/sunnxz.dev.git
cd sunnxz.dev
pnpm install --frozen-lockfile
pnpm dev
```

开发服务器默认在 `http://localhost:3000`。构建并预览静态版本：

```bash
pnpm build
pnpm preview
```

生成文件位于 `out/`，本地预览地址为 `http://localhost:4173`。部署时将 `out/` 作为站点目录即可。

## 内容与实现

页面使用 **Next.js 16、React 19、TypeScript、Tailwind CSS 4 和 GSAP 3**。文案与页面组件分开管理，两种语言使用相同的类型约束与展示组件。

| 路径 | 用途 |
| --- | --- |
| [`src/content/site.zh.ts`](src/content/site.zh.ts) / [`site.en.ts`](src/content/site.en.ts) | 中英文页面内容、链接与元信息 |
| [`src/content/types.ts`](src/content/types.ts) | 共享内容结构 |
| [`src/components/PortfolioPage.tsx`](src/components/PortfolioPage.tsx) | 飞鲸与海岸版的布局 |
| [`src/components/MeteorSky.tsx`](src/components/MeteorSky.tsx) / [`sky.css`](src/app/sky.css) | 首屏流星、星座、鲸鱼水滴与响应式构图 |
| [`ProjectAtlas.tsx`](src/components/ProjectAtlas.tsx) / [`constellation.ts`](src/lib/constellation.ts) / [`whale-geometry.ts`](src/lib/whale-geometry.ts) | 作品星图、点云投影和座头鲸表面采样 |
| [`AtlasEvidence.tsx`](src/components/AtlasEvidence.tsx) / [`QueueScene.tsx`](src/components/QueueScene.tsx) | 餐图交互、消息去重演示与 DDPM 实验对照 |
| [`atlas-jets.ts`](src/lib/atlas-jets.ts) / [`atlas-portrait.ts`](src/lib/atlas-portrait.ts) / [`atlas-ship.ts`](src/lib/atlas-ship.ts) | 喷注、人像与飞船的三维模型 |
| [`assets/whale-art.md`](assets/whale-art.md) | 飞鲸插画的构图说明及原始提示词 |
| [`src/components/ClassicPage.tsx`](src/components/ClassicPage.tsx) / [`classic.css`](src/components/classic.css) | 经典版的布局与样式 |
| [`src/app/globals.css`](src/app/globals.css) | 全局样式与响应式布局 |
| [`src/lib/motion-preference.ts`](src/lib/motion-preference.ts) | 读取并监听系统动效偏好 |
| [`public/images/`](public/images/) | 站点使用的视觉素材 |
| [`next.config.ts`](next.config.ts) | 静态导出与路径配置 |

如果参考这个项目搭建自己的网站，可以先修改两份内容文件，再替换图片与样式。动效会在浏览器确认系统偏好后启用。

## 检查

```bash
pnpm check
```

依次执行 ESLint、TypeScript 检查、Vitest、静态构建与导出审查。浏览器测试单独运行：

```bash
pnpm exec playwright install chromium webkit
pnpm build
pnpm test:e2e
```

Playwright 配置覆盖桌面、平板、移动端 Chromium 和移动端 WebKit；[CI](.github/workflows/ci.yml) 在提交与 Pull Request 中执行这些检查。

## 使用与署名

源代码采用 [MIT License](LICENSE)。个人文案、身份信息和视觉素材的使用范围见 [CONTENT_LICENSE.md](CONTENT_LICENSE.md)，部分项目图片来源见 [ASSET_SOURCES.md](ASSET_SOURCES.md)。复用代码时，请换成自己的内容与素材。
