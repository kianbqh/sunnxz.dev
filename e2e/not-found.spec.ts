import { expect, test } from "@playwright/test";

for (const locale of ["zh", "en"] as const) {
  test(`${locale} unknown path has a branded localized 404`, async ({ page }) => {
    const english = locale === "en";
    const response = await page.goto(`${english ? "/en" : ""}/missing-review-page/`);
    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", english ? "en" : "zh-CN");
    await expect(page.locator("h1")).toHaveText(
      english ? "This page isn't here" : "这个页面不在这里",
    );
    await expect(page.locator("head title")).toHaveCount(1);
    await expect(page).toHaveTitle(
      english ? "Page not found | Kian" : "找不到页面 | Kian",
    );
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
      "content",
      english
        ? "The link may be out of date. Head back home to continue."
        : "链接可能已失效，回主页继续看看。",
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.locator(".not-found-content .button-primary")).toHaveAttribute(
      "href", english ? "/en/" : "/",
    );
  });
}

test.describe("progressive enhancement", () => {
  test.use({ javaScriptEnabled: false });

  test("404 retains a Chinese fallback and an English home link without JavaScript", async ({ page }) => {
    const response = await page.goto("/en/missing-review-page/");
    expect(response?.status()).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
    await expect(page).toHaveTitle("找不到页面 | Kian");
    await expect(page.locator('head meta[name="description"]')).toHaveAttribute(
      "content", "链接可能已失效，回主页继续看看。",
    );
    await expect(page.locator("h1")).toHaveText("这个页面不在这里");
    await expect(page.getByRole("link", { name: "访问英文主页" })).toHaveAttribute(
      "href", "/en/",
    );
  });

  test("mobile sections stay reachable without JavaScript", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(page.locator("h1")).toBeVisible();
    await page.locator(".menu-toggle").click();
    const research = page.locator('.mobile-menu-panel a[href="#research"]');
    await expect(research).toBeVisible();
    await research.click();
    await expect(page).toHaveURL(/#research$/);
    await expect(page.locator("#research h2")).toBeVisible();
  });
});
