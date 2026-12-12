# sunnxz.dev

Kian 的双语个人网站，收录 AI 研究、工程项目和最近在做的事。用项目案例、研究记录与交互视觉，介绍工作本身和背后的思考。

**[访问中文站](https://www.sunnxz.dev/)** · **[Read in English](https://www.sunnxz.dev/en/)**

[![新版中文主页，右侧可旋转蓝色三叶结](docs/readme/field-notes.webp)](https://www.sunnxz.dev/)

## 2026 年 12 月 12 日 · 交互版

首页用浅色排版并列展示项目与证据。拖动三维点云或用方向键旋转，Home 键复位。进入 [Sentinel 回放](https://www.sunnxz.dev/#work) 可以检查 PostgreSQL 停机和恢复期间的 Kafka 偏移量。在 [ECE 285 实验](https://www.sunnxz.dev/#research) 切换检查方法，比较 8 种人为植入的训练目标错误。两项演示均在本地读取公开记录的固定数值，原始数据链接在对应图表下方。

导航栏可切换 [经典中文版](https://www.sunnxz.dev/classic/) 和 [经典英文版](https://www.sunnxz.dev/en/classic/)。两个设计共用一套项目、学籍与论文资料。动效开关和所在章节在切换时保留。

<details>
<summary>查看经典版截图与动效</summary>

[![打开经典中文站。桌面把标题叠在金色粒子图旁，手机把标题和操作按钮放在图的上方。](docs/readme/responsive-home.webp)](https://www.sunnxz.dev/classic/)

同一个首页，在桌面给主视觉留出横向空间，在手机上先读介绍，再往下看作品。两张图都截自动效暂停后的中文站。右上角的控件可以随时切换动效。[观看暂停操作（GIF，约 7 秒）](docs/readme/motion-control.gif)

</details>

## 关于这个网站

- **双语内容**：中文位于 `/`，英文位于 `/en/`，共用页面结构，各自维护文案与元信息。
- **项目与研究**：通过案例、界面图片和外部资料，串联做过的项目与正在探索的问题。
- **响应式布局**：针对手机、平板和桌面组织不同的阅读节奏。
- **可控制的动效**：使用 GSAP 呈现滚动与页面动效，支持手动暂停，并遵循系统的减少动态效果设置。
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
| [`src/components/Studio.tsx`](src/components/Studio.tsx) / [`studio.css`](src/components/studio.css) | 交互版的布局与样式 |
| [`src/components/PortfolioPage.tsx`](src/components/PortfolioPage.tsx) | 经典版的布局 |
| [`src/app/globals.css`](src/app/globals.css) | 全局样式与响应式布局 |
| [`src/lib/motion-preference.ts`](src/lib/motion-preference.ts) | 系统动效偏好、用户开关与跨页面状态 |
| [`public/images/`](public/images/) | 站点使用的视觉素材 |
| [`next.config.ts`](next.config.ts) | 静态导出与路径配置 |

如果参考这个项目搭建自己的网站，可以先修改两份内容文件，再替换图片与样式。动效会在浏览器确认系统偏好和用户设置后启用，服务端输出与首次加载保持静态，避免首次渲染时突然播放动画。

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
