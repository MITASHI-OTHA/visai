import { test, expect } from "@playwright/test";

test("Le loader annonce les étapes puis laisse la place à l’accueil", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  const message = page.locator("#vl .vl-msg");
  for (const text of [
    "Réveil de Nova",
    "Calibrage du regard",
    "Synchronisation",
    "Nova est en ligne",
  ])
    await expect(message).toHaveText(text);
  await expect(page.locator("#vl")).toHaveCount(0);
  await expect(page.locator("html")).not.toHaveClass(/vl-lock/);

  // Pas de nouveau loader en revenant à l’accueil par un lien interne
  await page
    .locator("header")
    .getByRole("link", { name: "Connexion", exact: true })
    .click();
  await page.waitForURL("**/connexion");
  await page
    .locator("header")
    .getByRole("link", { name: "Visai, accueil" })
    .click();
  await expect(page.locator("h1")).toContainText("Donnez un visage");
  await expect(page.locator("#vl")).toHaveCount(0);
  expect(errors).toEqual([]);
});

test("La barre de progression émet des bips après une interaction", async ({
  page,
}) => {
  await page.addInitScript(() => {
    const start = OscillatorNode.prototype.start;
    (window as any).beeps = 0;
    OscillatorNode.prototype.start = function (when) {
      (window as any).beeps++;
      start.call(this, when);
    };
  });
  await page.goto("/");
  await page.locator("#vl .vl-msg").click({ force: true });
  await expect(page.locator("#vl")).toHaveCount(0, { timeout: 15000 });
  const beeps = await page.evaluate(() => (window as any).beeps);
  expect(beeps).toBeGreaterThan(4);
  expect(beeps).toBeLessThanOrEqual(24);
});
