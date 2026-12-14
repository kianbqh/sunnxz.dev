import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

const routes = [
  { path: "/", lang: "zh-CN", name: "Kian", otherName: "Qihan Bao" },
  { path: "/en/", lang: "en", name: "Kian", otherName: "Qihan Bao" },
] as const;

test("a short mobile landscape menu keeps the contact link reachable", async ({ page }, info) => {
  test.skip(info.project.name !== "mobile-chromium", "Short landscape viewport");
  await page.setViewportSize({ width: 667, height: 280 });
  await page.goto("/en/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", /on|off/);
  await page.locator(".menu-toggle").tap();
  const contact = page.locator('.mobile-menu-panel a[href="#contact"]');
  await expect(contact).toBeInViewport({ ratio: 1 });
  await contact.tap();
  await expect(page).toHaveURL(/#contact$/);
  await expect(page.locator(".mobile-menu-panel")).toBeHidden();
});

for (const route of routes) {
  test(`${route.lang} page renders its own content`, async ({ page }) => {
    await page.goto(route.path);

    await expect(page.locator("html")).toHaveAttribute("lang", route.lang);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator("body")).toContainText(route.name);

    if (route.otherName) {
      await expect(page.locator("body")).not.toContainText(route.otherName);
      expect(await page.content()).not.toContain(route.otherName);
    }

    for (const id of ["work", "research", "journey", "now", "contact"]) {
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }

    for (const href of [
      "https://github.com/kianbqh/Nutri-flow",
      "https://doi.org/10.1117/12.3059122",
      "https://doi.org/10.1109/ICDSCA63855.2024.10859901",
      "https://play.sunnxz.dev",
      "mailto:kianbqh@gmail.com",
    ]) {
      const link = page.locator(`a[href="${href}"]`).first();
      await link.scrollIntoViewIfNeeded();
      await expect(link).toBeVisible();
    }
  });

  test(`${route.lang} page has no horizontal overflow`, async ({ page }) => {
    await page.goto(route.path);
    const dimensions = await page.evaluate(() => {
      const viewportWidth = document.documentElement.clientWidth;
      const offenders = [...document.querySelectorAll<HTMLElement>("body *")]
        .map((element) => {
          const box = element.getBoundingClientRect();
          return {
            className: element.className,
            left: Math.round(box.left),
            right: Math.round(box.right),
            width: Math.round(box.width),
          };
        })
        .filter(({ left, right }) => left < -1 || right > viewportWidth + 1)
        .slice(0, 8);

      return {
        documentWidth: document.documentElement.scrollWidth,
        viewportWidth,
        offenders,
      };
    });

    expect(
      dimensions.documentWidth,
      JSON.stringify(dimensions.offenders),
    ).toBeLessThanOrEqual(
      dimensions.viewportWidth + 1,
    );
  });

  test(`${route.lang} navigation and hero fit`, async ({ page }) => {
    await page.goto(route.path);

    const headerBox = await page.locator(".site-header").boundingBox();
    const actionBox = await page.locator(".hero-actions").boundingBox();
    const firstButton = page.locator(".hero-actions .button").first();
    const navBoxes = await page.locator(".primary-nav > a:visible, .header-controls > a:visible, .menu-toggle:visible").evaluateAll((links) =>
      links.map((link) => link.getBoundingClientRect()),
    );

    expect(headerBox?.height ?? 999).toBeLessThanOrEqual(80);
    expect((actionBox?.y ?? 9999) + (actionBox?.height ?? 0)).toBeLessThanOrEqual(
      page.viewportSize()?.height ?? 0,
    );
    await expect(firstButton).toHaveCSS("white-space", "nowrap");
    expect(navBoxes.length).toBeGreaterThanOrEqual(2);
    expect(new Set(navBoxes.map((box) => Math.round(box.top))).size).toBe(1);
  });

  test(`${route.lang} page passes an axe scan`, async ({ page }) => {
    await page.goto(route.path);
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();

    expect(results.violations).toEqual([]);
  });
}

test("language switch preserves the current section", async ({ page }) => {
  await page.goto("/#research");
  await page.locator(".language-switch").click();
  await page.waitForURL("**/en/#research");
  expect(new URL(page.url()).hash).toBe("#research");
});

test("English project titles stay inside their layout columns", async ({ page }) => {
  await page.goto("/en/");

  for (const projectId of ["jet-pt", "psdiffusion"]) {
    const project = page.locator(`[data-project-id="${projectId}"]`);
    const headingBox = await project.locator(".project-heading").boundingBox();
    const titleBox = await project.locator(".project-heading h2").boundingBox();

    expect(titleBox?.x ?? -1).toBeGreaterThanOrEqual((headingBox?.x ?? 0) - 1);
    expect((titleBox?.x ?? 0) + (titleBox?.width ?? 0)).toBeLessThanOrEqual(
      (headingBox?.x ?? 0) + (headingBox?.width ?? 0) + 1,
    );
  }
});

for (const path of ["/", "/en/"]) {
  test(`${path} direct section links settle below the fixed header`, async ({
    page,
  }) => {
    await page.goto(`${path}#research`);

    await expect
      .poll(async () => {
        const targetBox = await page.locator("#research").boundingBox();
        return targetBox?.y ?? 999;
      })
      .toBeLessThanOrEqual(105);

    const targetBox = await page.locator("#research").boundingBox();
    expect(targetBox?.y ?? -1).toBeGreaterThanOrEqual(55);
  });
}

test("skip link is the first keyboard stop", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", /^(on|off)$/);
  await page.keyboard.press("Tab");
  await expect(page.locator(".skip-link")).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#main-content")).toBeFocused();
});
