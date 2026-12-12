import { expect, test } from "@playwright/test";

test("reduced motion keeps content visible and disables the pin", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");

  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator(".motion-toggle")).toBeDisabled();
  await expect(page.locator("[data-story-hero]")).toBeVisible();
  await expect(page.locator("[data-story-flagship]")).toBeVisible();
  await expect(page.locator("[data-reveal]").first()).toBeVisible();
  await expect(page.locator("canvas[data-painted]")).toBeVisible();
  await expect(page.locator("[data-particle-flow]")).toHaveAttribute("data-motion-active", "false");
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".page-motion-root")).not.toHaveClass(/story-enhanced/);
  await page.goto("/classic/");
  await expect(page.locator("html")).toHaveAttribute("data-motion", "off");
  await expect(page.locator("[data-particle-flow]")).toHaveCount(2);
  await expect(page.locator("[data-particle-flow]").first()).toBeHidden();
  await expect(page.locator("[data-particle-flow]").first()).toHaveAttribute(
    "data-motion-active",
    "false",
  );
  await expect(page.locator(".pin-spacer")).toHaveCount(0);
  await expect(page.locator(".page-motion-root")).not.toHaveClass(/story-enhanced/);
});
