import { test, expect } from "@playwright/test";
for (const width of [320, 390, 768, 960, 1440]) {
  test("Visai à " + width + " px", async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    await page.goto("/");
    await expect(page.locator("#vl")).toHaveCount(0, { timeout: 15000 });
    async function checkWidth() {
      await page.evaluate(() => document.fonts.ready.then(() => true));
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBeLessThanOrEqual(width);
    }
    await checkWidth();
    await page.locator("#avatars").screenshot({
      path: test.info().outputPath("catalogue.png"),
    });
    await page.screenshot({ path: "test-results/" + width + ".png" });
    expect(
      await page.evaluate(() =>
        Array.from(document.images).every((i) => i.naturalWidth > 0),
      ),
    ).toBe(true);
    await page.getByRole("button", { name: "Vocal" }).click();
    await expect(page.locator("#demoState")).toHaveText("Parle…");
    await page.getByRole("button", { name: /Aicha/ }).click();
    await expect(page.locator("#demoAvatar")).toHaveAttribute(
      "src",
      "/Aisha.png",
    );
    await page.getByRole("button", { name: "Écrit" }).click();
    await expect(page.locator("#demoState")).toHaveText("Écrit…");
    const storeUrl = "https://chromewebstore.google.com/detail/ddhgomdinccddneakedcjbaphhbcjakb";
    const installLinks = page.locator('a[href="' + storeUrl + '"]');
    await expect(installLinks).toHaveCount(3);
    await expect(page.locator("header").locator(installLinks)).toHaveCount(1);
    await expect(page.locator("dialog").filter({ hasText: "Installer Visai" })).toHaveCount(0);
    await expect(page.locator("#tarifs")).toHaveCount(0);
    await expect(page.locator('a[href$="#tarifs"]')).toHaveCount(0);
    await expect(page.locator(".avatar-card")).toHaveCount(5);
    await expect(page.locator(".avatar-card .premium")).toHaveCount(2);
    await expect(page.locator("#premium-avatars")).toHaveCount(0);
    await expect(page.locator('a[href$="#premium-avatars"]')).toHaveCount(0);
    await expect(page.locator(".avatar-card .price-coin")).toHaveCount(0);
    await expect(
      page.getByText("Prix en euros · achat unique", { exact: true }),
    ).toHaveCount(0);
    if (width <= 900) await page.locator(".menu-toggle").click();
    await page.getByRole("link", { name: "Connexion", exact: true }).click();
    await page.waitForURL("**/connexion");
    await checkWidth();

    await page.screenshot({
      path: test.info().outputPath("login.png"),
      fullPage: true,
    });
    if (process.env.VISAI_TEST_DEV) {
      await page.locator("#email").fill("test@example.org");
      await page.locator("#password").fill("exemple1");
      await page.getByText("Se connecter", { exact: true }).click();
      await page.waitForURL("**/compte");
      await checkWidth();
      await page.getByText("Déconnexion", { exact: true }).click();
      await page.waitForURL("**/connexion");
    } else {
      await expect(page.locator("#email")).toBeDisabled();
      await expect(page.locator("main")).not.toContainText("demo@example.com");
    }
    expect(errors).toEqual([]);
  });
}
