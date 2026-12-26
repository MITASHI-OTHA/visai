import { test, expect } from "@playwright/test";
for (const width of [320, 390, 768, 960, 1440]) {
  test("Visai à " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    async function checkWidth() {
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    await checkWidth();
    await page.screenshot({path: "test-results/"+width+".png"});
    expect(
      await page.evaluate(() =>
        Array.from(document.images).every((i) => i.naturalWidth > 0),
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "Vocal" }).click();
    await expect(page.locator("#demoState")).toHaveText("Parle…");
    await page.getByRole("button", { name: /Aisha/ }).click();
    await expect(page.locator("#demoAvatar")).toHaveAttribute(
      "src",
      "/Aisha.png",
    );
    await page.getByRole("button", { name: "Écrit" }).click();
    await expect(page.locator("#demoState")).toHaveText("Écrit…");
    await page.locator("header button[aria-haspopup]").click();
    await expect(page.getByRole("dialog")).toContainText("manuelle");
    await page.keyboard.press("Escape");
    await page.getByText("Découvrir Premium").click();
    await expect(page.getByRole("dialog")).toContainText("aucun achat");
    await page.keyboard.press("Escape");
    if (width <= 900) await page.locator(".menu-toggle").click();
    await page.getByRole("link", { name: "Connexion", exact: true }).click();
    await page.waitForURL("**/connexion");
    await checkWidth();
    await page.locator("input").fill("test@example.org");
    await page.getByText("Simuler la connexion").click();
    await page.waitForURL(/\/compte\??$/);
    await checkWidth();
    await page.getByText("Quitter la démo").click();
    await page.waitForURL("**/connexion");
    expect(errors).toEqual([]);
  });
}
