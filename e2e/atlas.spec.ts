import { expect, test, type Page } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
});

async function openMap(page: Page, root: "/" | "/en/") {
  const zh = root === "/";
  await page.goto(root);
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await page.getByRole("button", { name: zh ? "探索作品星图" : "Project map" }).click();
  const map = page.getByRole("dialog", { name: zh ? "作品星图" : "Project map" });
  const stars = map.getByRole("group", { name: zh ? "选择作品" : "Choose a project" });
  const preview = map.getByRole("heading", { level: 3 });
  const canvas = map.locator("canvas");
  await expect(stars.getByRole("button")).toHaveCount(6);
  await expect(canvas).toHaveAttribute("data-painted", "overview-0");
  await expect(preview).toHaveCount(0);

  async function choose(name: string) {
    const star = stars.getByRole("button", { name, exact: true });
    await star.click();
    await expect(star).toHaveAttribute("aria-pressed", "true");
    await expect(preview).toHaveText(name);
  }
  async function jump(target: string) {
    const link = map.getByRole("link", { name: zh ? "查看项目" : "View project" });
    await expect(link).toHaveAttribute("href", target);
    await link.click();
    await expect(map).toBeHidden();
    await expect(page).toHaveURL(root + target);
    await expect(page.locator(target)).toBeInViewport();
  }
  return { map, canvas, preview, choose, jump };
}

test("Chinese map highlights meal regions, resets between projects and replays recovery", async ({ page }) => {
  const { map, preview, choose, jump } = await openMap(page, "/");
  await choose("Nutri-flow");
  // Select the steak directly on the plate.
  const meal = map.locator('[data-evidence="nutri-flow"]');
  await meal.locator('[data-food="1"] > g').first().click();
  await expect(map.getByRole("button", { name: "牛排" })).toHaveAttribute("aria-pressed", "true");
  await meal.locator('[data-food="4"] > g').first().click();
  await expect(map.getByRole("button", { name: "生姜" })).toHaveAttribute("aria-pressed", "true");
  await expect(map.getByText(/数据集标注为生菜/)).toBeVisible();
  await map.getByRole("button", { name: "上一个作品" }).click();
  await expect(preview).toHaveText("星烬回路");
  await map.getByRole("button", { name: "下一个作品" }).click();
  await expect(map.getByRole("button", { name: "全图" })).toHaveAttribute("aria-pressed", "true");
  await choose("Sentinel");
  const queue = map.locator('[data-evidence="sentinel"]').getByRole("img");
  await expect(queue).toHaveAccessibleName(/已停机，21 条消息/);
  await map.getByRole("button", { name: "恢复消费" }).click();
  await expect(queue).toHaveAccessibleName(/已恢复，20 份案件，去重 1 条/);
  await jump("#sentinel");
});

test("English map switches models, previews the burst and compares diffusion samples", async ({ page }) => {
  const { map, canvas, choose, jump } = await openMap(page, "/en/");
  await choose("Jet pT reconstruction");
  await expect(canvas).toHaveAttribute("data-painted", "jet-pt-0");
  await map.getByRole("button", { name: "Jets only" }).click();
  await expect(canvas).toHaveAttribute("data-painted", "jet-pt-1");
  await choose("PSDiffusion");
  await expect(canvas).toHaveAttribute("data-painted", "psdiffusion-0");
  await canvas.click();
  await expect(canvas).toHaveAttribute("data-painted", "psdiffusion-1");
  await choose("Starfall Circuit");
  await expect(canvas).toHaveAttribute("data-painted", "starfall-circuit-0");
  await map.getByRole("button", { name: "Overdrive" }).click();
  await expect(canvas).toHaveAttribute("data-painted", "starfall-circuit-1");
  await canvas.press("q");
  await expect(canvas).toHaveAttribute("data-painted", "starfall-circuit-2");
  const game = map.getByRole("link", { name: "Play game" });
  await expect(game).toHaveAttribute("href", "https://play.sunnxz.dev");
  await expect(game).toHaveAttribute("target", "_blank");
  await map.getByRole("button", { name: "Back to whale" }).click();
  await expect(canvas).toHaveAttribute("data-painted", "overview-0");
  await choose("VAE and diffusion");
  const scores = map.locator('[data-evidence="objective-testing"] figcaption b');
  await expect(scores).toHaveText(["FD 20.65", "FD 54.19"]);
  await map.getByRole("button", { name: "Step correction" }).click();
  await expect(scores).toHaveText(["FD 20.65", "FD 20.73"]);
  await jump("#objective-testing");
});

test("game preview switches between the dawn menu and overdrive screenshots", async ({ page }) => {
  await page.goto("/#starfall-circuit");
  const preview = page.locator("#starfall-circuit");
  const menu = preview.locator('img[alt*="晨光"]');
  const play = preview.locator('img[alt*="超频"]');
  await expect(menu).toBeVisible();
  await expect(play).toBeHidden();
  await preview.getByRole("radio", { name: "超频实战" }).check();
  await expect(menu).toBeHidden();
  await expect(play).toBeVisible();
  await preview.getByRole("radio", { name: "晨弧首页" }).check();
  await expect(menu).toBeVisible();
  await expect(play).toBeHidden();
  for (const image of [menu, play]) {
    await expect.poll(() => image.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
  }
});

test("mobile stars stay under the finger and turning the phone keeps the selected mode", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile-chromium", "Touch gestures and orientation changes");
  await page.setViewportSize({ width: 390, height: 844 });
  const { map, canvas, choose } = await openMap(page, "/en/");
  const stars = map.getByRole("group", { name: "Choose a project" }).getByRole("button");
  const positions = () => stars.evaluateAll(nodes => nodes.map(node => {
    const { x, y, width, height } = node.getBoundingClientRect();
    return [Math.round(x + width / 2), Math.round(y + height / 2)];
  }));
  const initial = await positions();
  await choose("Nutri-flow");
  await map.getByRole("button", { name: "Ginger" }).tap();
  expect(await positions()).toEqual(initial);
  await choose("Starfall Circuit");
  await expect(canvas).toHaveAttribute("data-painted", "starfall-circuit-0");
  expect(await positions()).toEqual(initial);
  const [x, y] = initial[5];
  await page.touchscreen.tap(x, y);
  const bounds = (await canvas.boundingBox())!;
  const cx = bounds.x + bounds.width / 2;
  const cy = bounds.y + bounds.height / 2;
  await page.mouse.move(cx, cy);
  await page.mouse.down();
  await page.mouse.move(cx + 50, cy);
  await page.mouse.move(cx, cy);
  await page.mouse.up();
  await expect(map.getByRole("button", { name: "Cruise" })).toHaveAttribute("aria-pressed", "true");
  const mode = map.getByRole("button", { name: "Overdrive" });
  await mode.tap();
  for (const [width, height] of [[844, 390], [568, 320], [390, 844]]) {
    await page.setViewportSize({ width, height });
    await expect(mode).toHaveAttribute("aria-pressed", "true");
    await expect(map.getByRole("link", { name: "Play game" })).toBeInViewport({ ratio: 1 });
    await expect(map.getByRole("button", { name: "Close map" })).toBeInViewport({ ratio: 1 });
    await expect.poll(() => map.evaluate(el => el.scrollHeight - el.clientHeight)).toBeLessThanOrEqual(1);
  }
  expect(await positions()).toEqual(initial);
});

test("map stays modal while the animated hero is pinned and unpinned", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-chromium", "Resize through the desktop motion breakpoint");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.setViewportSize({ width: 900, height: 820 });
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  await page.getByRole("button", { name: "探索作品星图" }).click();
  const modal = page.locator("#project-atlas:modal");
  await expect(modal).toBeVisible();
  await page.setViewportSize({ width: 1440, height: 900 });
  const pinned = page.locator("#main-content.story-enhanced");
  await expect(pinned).toHaveCount(1);
  await expect(modal).toBeVisible();
  await modal.getByRole("button", { name: "星烬回路", exact: true }).click();
  await modal.getByRole("button", { name: "超频", exact: true }).click();
  await page.keyboard.press("Tab");
  await expect(pinned).toHaveCount(0);
  await page.keyboard.press("q");
  await expect(modal.locator("canvas")).toHaveAttribute("data-painted", "starfall-circuit-2");
  await page.keyboard.press("Escape");
  await expect(modal).toHaveCount(0);
});

test("keyboard rotation stays on the whale overview and Escape restores focus", async ({ page }, info) => {
  test.skip(info.project.name !== "desktop-chromium", "Desktop keyboard and pixel regression");
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  const launch = page.getByRole("button", { name: "探索作品星图" });
  await launch.press("Enter");
  const map = page.getByRole("dialog", { name: "作品星图" });
  const whale = map.locator('canvas[data-painted="overview-0"]');
  await expect(whale).toBeVisible();
  const pixels = () => whale.evaluate((c: HTMLCanvasElement) => {
    const data = c.getContext("2d")!.getImageData(0, 0, c.width, c.height).data;
    let hash = 2166136261;
    for (let i = 0; i < data.length; i += 64) hash = Math.imul(hash ^ data[i], 16777619);
    return hash;
  });
  const original = await pixels();
  await whale.press("ArrowRight");
  await expect.poll(pixels).not.toBe(original);
  await expect(map.getByRole("heading", { level: 3 })).toHaveCount(0);
  await whale.press("Home");
  await expect.poll(pixels).toBe(original);
  await page.keyboard.press("Escape");
  await expect(map).toBeHidden();
  await expect(launch).toBeFocused();
});
