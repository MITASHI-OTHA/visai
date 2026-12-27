import { test, expect } from "@playwright/test";
import { AVATARS } from "../app/avatars/catalog";
import {
  availability,
  ownedAvatarIds,
  purchasesForUser,
  type AvatarPurchase,
} from "../app/avatars/purchases";

const paid: AvatarPurchase = {
  id: "payment-1",
  userId: "account-a",
  avatarId: "maya",
  amountCents: 300,
  currency: "eur",
  createdAt: "2026-12-27T12:00:00Z",
  status: "paid",
  verified: true,
};

test("Catalogue et montants individuels en centimes", () => {
  expect(AVATARS.map((item) => [item.id, item.priceCents])).toEqual([
    ["nova", 0],
    ["onyx", 0],
    ["luna", 0],
    ["maya", 300],
    ["alex", 300],
    ["samir", 300],
    ["aisha", 500],
    ["daniel", 500],
  ]);
});

test("Un paiement confirmé ne donne accès qu’à son avatar et à son compte", () => {
  expect([...ownedAvatarIds([paid], "account-a")]).toEqual(["maya"]);
  expect([...ownedAvatarIds([paid], "account-b")]).toEqual([]);
  expect(availability([paid], "account-a", "daniel")).toBe("available");
  expect(
    purchasesForUser(
      [paid, { ...paid, id: "payment-2", userId: "account-b" }],
      "account-b",
    ),
  ).toHaveLength(1);
});

test("La confirmation non vérifiée, le mauvais prix et la mauvaise devise ne donnent aucun droit", () => {
  for (const purchase of [
    { ...paid, verified: false },
    { ...paid, amountCents: 1 },
    { ...paid, currency: "usd" as "eur" },
  ])
    expect(ownedAvatarIds([purchase], "account-a").size).toBe(0);
});

test("Les doublons ne donnent pas de second droit et bloquent un nouvel achat", () => {
  const duplicate = { ...paid, id: "payment-duplicate" };
  expect(ownedAvatarIds([paid, duplicate], "account-a").size).toBe(1);
  expect(availability([paid, duplicate], "account-a", "maya")).toBe("owned");
});

test("Paiement en attente et échec ne débloquent rien", () => {
  const pending = { ...paid, status: "pending" as const, verified: false };
  const failed = { ...paid, status: "failed" as const, verified: false };
  expect(availability([pending], "account-a", "maya")).toBe("pending");
  expect(availability([failed], "account-a", "maya")).toBe("available");
  expect(ownedAvatarIds([pending, failed], "account-a").size).toBe(0);
});

test("Un remboursement supprime seulement le droit du paiement concerné", () => {
  const refunded = { ...paid, status: "refunded" as const };
  const otherPurchase = {
    ...paid,
    id: "payment-2",
    avatarId: "aisha" as const,
    amountCents: 500,
  };
  expect([...ownedAvatarIds([refunded, otherPurchase], "account-a")]).toEqual([
    "aisha",
  ]);
  expect(availability([refunded], "account-a", "maya")).toBe("available");
  expect(availability([refunded], "account-a", "nova")).toBe("free");
});
