import { expect, test } from "@playwright/test";

test("the classic edition keeps the incoming section before hydration", async ({ page }) => {
  await page.route("**/_next/**/*.js*", (route) => route.abort());
  await page.goto("/classic/#research");
  await expect(page.locator("html")).not.toHaveAttribute("data-motion");
  await page.locator(".edition-switch").click();
  await expect(page).toHaveURL("/#research");
});

for (const root of ["/", "/en/"]) {
  test(root + " replays recorded offsets, resets and compares objectives", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(root + "#work");
    await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
    await expect(page.locator("[data-backlog]")).toHaveText("21");
    await expect(page.locator("[data-offsets]")).toHaveText("1 / 22");
    await page.locator("[data-reset]").click();
    await expect(page.locator("[data-offsets]")).toHaveText("1 / 1");
    const radios = page.locator("[data-drill] input");
    await radios.nth(0).focus();
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("[data-backlog]")).toHaveText("21");
    await page.keyboard.press("ArrowRight");
    await expect(page.locator("[data-backlog]")).toHaveText("0");
    await expect(page.locator("[data-offsets]")).toHaveText("22 / 22");
    await expect(page.locator("[data-drill]")).toContainText("5.23");
    const options = page.locator("#research button[aria-pressed]");
    for (const [index, count] of [2, 6, 8].entries()) {
      await options.nth(index).click();
      await expect(options.nth(index)).toHaveAttribute("aria-pressed", "true");
      await expect(page.locator("[data-hit=true]")).toHaveCount(count);
    }
  });

  test(root + " lets visitors rotate a model and compare designs", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(root);
    const canvas = page.locator(".artboard canvas[data-painted]");
    await expect(canvas).toBeVisible();
    const pixels = () => canvas.evaluate((c: HTMLCanvasElement) => c.toDataURL().length);
    const original = await pixels();
    await canvas.press("ArrowLeft");
    await expect.poll(pixels).not.toBe(original);
    await canvas.press("Home");
    await expect.poll(pixels).toBe(original);
    await page.locator(".shape-selector button").last().click();
    await expect(page.locator(".shape-selector")).toContainText("02");
    await expect.poll(pixels).not.toBe(original);
    await page.goto(root + "#research");
    await page.locator(".edition-switch").click();
    await expect(page).toHaveURL(new URL(root + "classic/#research", page.url()).href);
    await expect(page.locator('[data-project-id="sentinel"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await page.locator(".edition-switch").click();
    await expect(page).toHaveURL(new URL(root + "#research", page.url()).href);
  });
}

test("the replay reserves its space before hydration on mobile", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/#research");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  const shift = await page.locator("#research").evaluate(async (target) => {
    await document.fonts.ready;
    const root = document.documentElement;
    const mode = root.dataset.motion;
    const position = () => target.getBoundingClientRect().top + window.scrollY;
    const hydrated = position();
    delete root.dataset.motion;
    const initial = position();
    root.dataset.motion = mode;
    return Math.abs(hydrated - initial);
  });
  expect(shift).toBeLessThan(1);
});
