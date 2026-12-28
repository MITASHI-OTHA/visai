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

test("La voix du loader est servie", async ({ request }) => {
  const response = await request.get("/nova-voice.mp3");
  expect(response.ok()).toBe(true);
  expect(response.headers()["content-type"]).toContain("audio/mpeg");
});
