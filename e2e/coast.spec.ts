import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("the coast follows the saved theme across languages without changing motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const theme = page.locator(".theme-toggle");
  const sky = page.locator(".hero-figure");
  const suffix = page.viewportSize()!.width < 768 ? "-mobile" : "";
  const picture = (name: string) => new RegExp(`coast-${name}${suffix}\\.webp`);

  await expect(sky).toHaveCSS("background-image", picture("day"));
  await expect(theme).toHaveAccessibleName("切换到夜景");
  const night = page.waitForResponse((r) => picture("night").test(r.url()) && r.ok());
  await theme.click();
  await night;
  await expect(theme).toHaveAccessibleName("切换到日景");
  await expect(sky).toHaveCSS("background-image", picture("night"));
  await page.locator(".language-switch").click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(sky).toHaveCSS("background-image", picture("night"));
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(theme).toHaveAccessibleName("Switch to day");

  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(results.violations).toEqual([]);
  await theme.click();
  await expect(sky).toHaveCSS("background-image", picture("day"));
});

test("all four project contributions are available without JavaScript", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/#work");
  const disclosures = page.locator("#work details");
  await expect(disclosures).toHaveCount(4);
  for (const disclosure of await disclosures.all()) {
    await disclosure.locator("summary").click();
    await expect(disclosure.locator("p")).toBeVisible();
    await expect(disclosure.locator("li").first()).toBeVisible();
  }
  await page.close();
});
