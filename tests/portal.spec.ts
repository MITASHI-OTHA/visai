import { test, expect } from "@playwright/test";

const local = !!process.env.VISAI_TEST_DEV;
test("Récupération et inscription", async ({ page }) => {
  await page.goto("/connexion");
  await page.getByText("Mot de passe oublié ?").click();
  await expect(page).toHaveURL(/mot-de-passe-oublie/);
  if (local) {
    await page.locator("#email").fill("visai@example.com");
    await page.getByRole("button", { name: "Demander un lien" }).click();
    await page.getByText("Ouvrir le lien simulé").click();
    await page.locator("#password").fill("exemple1");
    await page.locator("#confirmation").fill("exemple1");
    await page
      .getByText("Réinitialiser le mot de passe", { exact: true })
      .click();
    await expect(page.locator("main [role=status]")).toContainText("simulée");
  } else {
    await expect(page.locator("#email")).toBeDisabled();
    await page.goto("/reinitialisation");
    await expect(page.locator("#password")).toBeDisabled();
  }
  await page.goto("/inscription");
  if (!local) {
    await expect(page.locator("#confirmation")).toBeDisabled();
    await page.goto("/verification-email");
    await expect(page.locator("main button[type=submit]")).toBeDisabled();
    return;
  }
  await page.locator("#email").fill("visai@example.com");
  await page.locator("#password").fill("exemple1");
  await page.locator("#confirmation").fill("exemple2");
  await page.getByText("Créer mon compte").click();
  await expect(page.locator("main [role=alert]")).toContainText(
    "ne correspondent pas",
  );
  await page.locator("#confirmation").fill("exemple1");
  await page.getByText("Créer mon compte").click();
  await page.getByText("Renvoyer le lien").click();
  await page.getByText("Simuler la vérification").click();
  await expect(page).toHaveURL(/\/compte$/);
});

test("Accès au compte et retour à la rubrique demandée", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 390, height: 850 });
  if (!local)
    await context.addCookies([
      { name: "visai-preview", value: "open", url: "http://127.0.0.1:3147" },
    ]);
  await page.goto("/compte/avatars");
  await expect(page).toHaveURL(/connexion\?retour=/);
  if (!local) {
    for (const path of [
      "",
      "/boutique",
      "/achats",
      "/abonnement",
      "/extension",
      "/profil",
    ]) {
      await page.goto("/compte" + path);
      await expect(page).toHaveURL(/\/connexion/);
    }
    return;
  }
  await page.locator("#email").fill("test@example.com");
  await page.locator("#password").fill("exemple1");
  await page.getByText("Se connecter", { exact: true }).click();
  await expect(page).toHaveURL(/\/compte\/avatars$/);
  const fixtures = (process.env.VISAI_PREVIEW_ORDERS ?? "")
    .split(",")
    .filter((v) => v.endsWith(":paid"));
  await expect(page.locator(".collection img")).toHaveCount(
    3 + fixtures.length,
  );
  await expect(page.getByText("Verrouillé")).toHaveCount(0);
  await page.screenshot({
    path: test.info().outputPath("avatars.png"),
    fullPage: true,
  });
  await page.goto("/compte/abonnement");
  await expect(page).toHaveURL(/\/compte\/boutique$/);
  await expect(page.locator(".shop-item")).toHaveCount(5);
  await page.screenshot({path:test.info().outputPath("boutique.png"),fullPage:true});
  for (const entry of fixtures) {
    const id = entry.split(":")[0];
    const name = (
      {
        maya: "Maya",
        alex: "Alex",
        samir: "Samir",
        aisha: "Aicha",
        daniel: "Daniel",
      } as Record<string, string>
    )[id];
    await expect(
      page.getByRole("button", { name: name + " · Déjà acheté", exact: true }),
    ).toBeDisabled();
  }
  await page
    .getByRole("button", { name: "Acheter Daniel", exact: true })
    .click();
  await expect(page.getByRole("dialog")).toContainText(/5\s*€/);
  await page.screenshot({path:test.info().outputPath("confirmation.png"),fullPage:true});
  await expect(
    page.getByRole("button", { name: /Confirmer l’achat/ }),
  ).toBeDisabled();
  await page.keyboard.press("Escape");
  await page.getByRole("link", { name: "Mes achats", exact: true }).click();
  if (fixtures.length)
    await expect(page.locator("tbody")).toContainText("Payé");
  await page.getByText("Mon extension", { exact: true }).click();
  await page.getByText("Simuler l’association").click();
  await page.getByText("Synchroniser mes droits").click();
  await page.getByText("Dissocier").click();
  await page.getByText("Profil et sécurité", { exact: true }).click();
  await page.getByText("Demander la suppression").click();
  await page.getByText("Annuler").click();
  await page.getByText("Se déconnecter").click();
  await expect(page).toHaveURL(/connexion$/);
});
