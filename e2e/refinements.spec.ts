import { expect, test, type Locator, type Page } from "@playwright/test";

const routes = [
  { path: "/", otherPath: "/en/" },
  { path: "/en/", otherPath: "/" },
] as const;

async function ready(page: Page, desktop = false) {
  await expect(page.locator("html")).toHaveAttribute("data-motion", "on");
  if (desktop) {
    // Wait for the lazy-loaded GSAP module, not merely server-rendered content.
    await expect(page.locator(".page-motion-root")).toHaveClass(/story-enhanced/);
    await expect(page.locator(".pin-spacer")).toHaveCount(1);
  }
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
}

async function afterFrames(page: Page, count = 8) {
  await page.evaluate(
    (frames) => new Promise<void>((resolve) => {
      function frame() {
        if (--frames <= 0) {
          resolve();
        } else {
          requestAnimationFrame(frame);
        }
      }
      requestAnimationFrame(frame);
    }),
    count,
  );
}

async function canvasFingerprint(page: Page) {
  return page.locator('canvas[data-particle-flow="hero"]').evaluate((element) => {
    const pixels = (element as HTMLCanvasElement).toDataURL();
    let hash = 2166136261;
    for (let index = 0; index < pixels.length; index += 1) {
      hash = Math.imul(hash ^ pixels.charCodeAt(index), 16777619);
    }
    return hash >>> 0;
  });
}

async function expectTouchTargets(targets: Locator) {
  const boxes = await targets.evaluateAll((elements) => elements.map((element) => {
    const { width, height } = element.getBoundingClientRect();
    return {
      label: element.getAttribute("aria-label") ?? element.textContent?.trim(),
      width,
      height,
    };
  }));
  expect(boxes.length).toBeGreaterThan(0);
  for (const box of boxes) {
    expect(box.width, `${box.label}: target width`).toBeGreaterThanOrEqual(44);
    expect(box.height, `${box.label}: target height`).toBeGreaterThanOrEqual(44);
  }
}

for (const route of routes) {
  test(`${route.path} language switching follows scrolling, including a stale hash`, async ({
    page,
    isMobile,
    browserName,
  }) => {
    for (const fragment of ["", "#research"]) {
      await page.goto(`${route.path}${fragment}`);
      await ready(page, !isMobile);

      if (fragment) {
        await expect.poll(async () =>
          (await page.locator("#research").boundingBox())?.y ?? 999,
        ).toBeLessThanOrEqual(110);
      }

      const box = await page.locator("#now").boundingBox();
      expect(box).not.toBeNull();
      const scrollDelta = (box?.y ?? 0) - 96;
      if (isMobile && browserName === "webkit") {
        // Playwright's mobile WebKit does not expose wheel or touch-swipe input.
        // Exercise ordinary document scrolling without assigning a fragment.
        await page.evaluate((top) => window.scrollBy({ top, behavior: "instant" }), scrollDelta);
      } else {
        await page.mouse.move((page.viewportSize()?.width ?? 390) / 2, 250);
        await page.mouse.wheel(0, scrollDelta);
      }
      await expect.poll(async () =>
        Math.abs(((await page.locator("#now").boundingBox())?.y ?? 999) - 96),
      ).toBeLessThan(28);

      // No anchor was activated. The URL must still be empty or stale here.
      expect(new URL(page.url()).hash).toBe(fragment);
      await page.locator(".language-switch").click();
      await expect(page).toHaveURL(new URL(`${route.otherPath}#now`, page.url()).href);
    }
  });

  test(`${route.path} keyboard navigation reaches work, papers and email after motion loads`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Desktop pin and keyboard regression");
    await page.goto(route.path);
    await ready(page, true);

    const visibility = await page.locator("[data-reveal]").evaluateAll((elements) =>
      elements.map((element) => {
        const style = getComputedStyle(element);
        return { visibility: style.visibility, opacity: Number(style.opacity) };
      }),
    );
    expect(visibility.every((style) =>
      style.visibility === "visible" && style.opacity === 1,
    )).toBe(true);

    const expected = [
      "https://github.com/kianbqh/Nutri-flow",
      "https://doi.org/10.1117/12.3059122",
      "https://doi.org/10.1109/ICDSCA63855.2024.10859901",
      "mailto:kianbqh@gmail.com",
    ];
    const reached: string[] = [];

    // Use sequential Tab only: no locator.focus() or scrollIntoView() shortcut.
    for (let stop = 0; stop < 42 && reached.length < expected.length; stop += 1) {
      await page.keyboard.press("Tab");
      const href = await page.evaluate(() => document.activeElement?.getAttribute("href"));
      if (href && expected.includes(href) && !reached.includes(href)) {
        reached.push(href);
        await expect.poll(async () => page.evaluate(() => {
          const box = document.activeElement?.getBoundingClientRect();
          const header = document.querySelector(".site-header")?.getBoundingClientRect();
          return Boolean(box && box.top >= (header?.bottom ?? 80) - 1 &&
            box.bottom <= window.innerHeight + 1);
        })).toBe(true);
      }
    }

    expect(reached).toEqual(expected);
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
  });

  test(`${route.path} work anchor lands on fully opaque and stationary text`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(route.path);
    await ready(page, !isMobile);
    await page.locator('.hero-actions a[href="#work"]').click();
    await expect(page).toHaveURL(/#work$/);
    await expect.poll(async () =>
      (await page.locator("#work").boundingBox())?.y ?? 999,
    ).toBeLessThanOrEqual(110);
    await expect(page.locator("[data-flagship-copy]")).toHaveCSS("opacity", "1");
    await expect(page.locator("[data-flagship-copy]")).toHaveCSS("transform", "none");
    await expect(page.locator("[data-flagship-copy]")).toHaveCSS("visibility", "visible");
  });

  test(`${route.path} mobile menu handles escape, outside click and section focus`, async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, "Native mobile disclosure regression");
    await page.goto(route.path);
    await ready(page);
    const menu = page.locator(".mobile-menu");
    const toggle = page.locator(".menu-toggle");
    const panel = page.locator(".mobile-menu-panel");

    await expect(menu).not.toHaveAttribute("open", "");
    await expect(panel).toBeHidden();
    await expect(page.locator(".desktop-nav-link").first()).toBeHidden();
    await expectTouchTargets(page.locator(
      ".site-header a:visible, .site-header button:visible, .site-header summary:visible",
    ));

    await toggle.click();
    await expect(menu).toHaveAttribute("open", "");
    await expect(toggle).toHaveAttribute("aria-expanded", "true");
    await expect(panel.locator("a:visible")).toHaveCount(5);
    await expectTouchTargets(panel.locator("a:visible"));
    await page.keyboard.press("Escape");
    await expect(panel).toBeHidden();
    await expect(toggle).toBeFocused();

    await toggle.click();
    await expect(panel).toBeVisible();
    await page.mouse.click(8, (page.viewportSize()?.height ?? 844) - 12);
    await expect(panel).toBeHidden();

    await toggle.click();
    await panel.locator('a[href="#now"]').click();
    await expect(panel).toBeHidden();
    await expect(page).toHaveURL(/#now$/);
    await expect(page.locator("#now")).toBeFocused();
  });

  test(`${route.path} narrow phones keep complete calls to action and single-line controls`, async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, "Explicit width matrix is run once in the desktop browser");
    for (const viewport of [
      { width: 320, height: 568 },
      { width: 375, height: 667 },
      { width: 390, height: 844 },
    ]) {
      await page.setViewportSize(viewport);
      await page.goto(route.path);
      await ready(page);

      const bounds = await page.evaluate(() => {
        const actions = document.querySelector(".hero-actions")!.getBoundingClientRect();
        return {
          actionBottom: actions.bottom,
          width: document.documentElement.scrollWidth,
          viewport: document.documentElement.clientWidth,
        };
      });
      expect(bounds.actionBottom, JSON.stringify(viewport)).toBeLessThanOrEqual(viewport.height);
      expect(bounds.width).toBeLessThanOrEqual(bounds.viewport + 1);
      await expect(page.locator(".mobile-menu-panel")).toBeHidden();
      await expectTouchTargets(page.locator(
        ".site-header a:visible, .site-header button:visible, .site-header summary:visible",
      ));
      for (const action of await page.locator(".hero-actions .button").all()) {
        await expect(action).toHaveCSS("white-space", "nowrap");
      }

      if (route.path === "/") {
        await expect(page.locator("h1")).toHaveAccessibleName("Kian");
        expect(await page.locator("h1").evaluate((el) => el.scrollWidth <= el.clientWidth + 1)).toBe(true);
        await page.goto("/classic/");
        await ready(page);
        await expect(page.locator("h1 .headline-phrase")).toHaveText(["让想法", "在现实中运行"]);
        const lines = await page.locator("h1 .headline-phrase").evaluateAll((phrases) =>
          phrases.map((phrase) => {
            const range = document.createRange();
            range.selectNodeContents(phrase);
            const tops = [...range.getClientRects()].map((rect) => rect.top);
            return Math.max(...tops) - Math.min(...tops);
          }),
        );
        expect(lines.every((spread) => spread < 1)).toBe(true);
      }
    }
  });
}

test("motion pause stops drawing and pinning, persists across reload and language, and resumes", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "Desktop motion and persistent preference regression");
  await page.goto("/");
  await ready(page, true);
  const firstFrame = await canvasFingerprint(page);
  await expect.poll(() => canvasFingerprint(page)).not.toBe(firstFrame);

  await page.locator(".motion-toggle").click();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator('[data-particle-flow="hero"]')).toHaveAttribute("data-motion-active", "false");
  const pausedFrame = await canvasFingerprint(page);
  await afterFrames(page);
  expect(await canvasFingerprint(page)).toBe(pausedFrame);

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator(".motion-toggle")).toBeEnabled();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await page.locator(".language-switch").click();
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator(".motion-toggle")).toHaveAccessibleName("Enable motion");

  await page.locator(".motion-toggle").click();
  await ready(page, true);
  const resumedFrame = await canvasFingerprint(page);
  await expect.poll(() => canvasFingerprint(page)).not.toBe(resumedFrame);

  // A live system preference change wins over an enabled site preference.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator(".motion-toggle")).toBeDisabled();
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
});

test("English reconstruction stays whole at the narrow desktop breakpoint", async ({ page, isMobile }) => {
  test.skip(isMobile, "Explicit desktop breakpoint regression");
  await page.setViewportSize({ width: 1024, height: 768 });
  await page.goto("/en/");
  await ready(page, true);
  const glyphs = await page.locator('[data-project-id="jet-pt"] .project-heading h2').evaluate((heading) => {
    const word = "reconstruction";
    const text = [...heading.childNodes].find((node) => node.textContent?.includes(word));
    if (!text || text.nodeType !== Node.TEXT_NODE) {
      return [];
    }
    const offset = text.textContent!.indexOf(word);
    return [...word].map((_, index) => {
      const range = document.createRange();
      range.setStart(text, offset + index);
      range.setEnd(text, offset + index + 1);
      const box = range.getBoundingClientRect();
      const column = heading.parentElement!.getBoundingClientRect();
      return { top: box.top, right: box.right, columnRight: column.right };
    });
  });
  expect(glyphs).toHaveLength("reconstruction".length);
  expect(Math.max(...glyphs.map((glyph) => glyph.top)) -
    Math.min(...glyphs.map((glyph) => glyph.top))).toBeLessThan(1);
  expect(glyphs.every((glyph) => glyph.right <= glyph.columnRight + 1)).toBe(true);
});
