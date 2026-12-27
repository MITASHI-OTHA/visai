import { AVATARS, type AvatarId } from "./catalog";

export type PurchaseStatus = "pending" | "paid" | "failed" | "refunded";
export type AvatarPurchase = {
  id: string;
  userId: string;
  avatarId: AvatarId;
  amountCents: number;
  currency: "eur";
  createdAt: string;
  status: PurchaseStatus;
  verified: boolean;
  receiptUrl?: string;
};

// Read model only. These helpers neither accept payments nor validate Stripe events.
// The future server adapter must supply verified, account-scoped purchase records.
export function purchasesForUser(
  purchases: readonly AvatarPurchase[],
  userId: string,
) {
  return purchases.filter((purchase) => purchase.userId === userId);
}

export function ownedAvatarIds(
  purchases: readonly AvatarPurchase[],
  userId: string,
) {
  return new Set(
    purchasesForUser(purchases, userId)
      .filter((purchase) => {
        const avatar = AVATARS.find((item) => item.id === purchase.avatarId);
        return (
          avatar &&
          avatar.priceCents > 0 &&
          purchase.status === "paid" &&
          purchase.verified &&
          purchase.currency === "eur" &&
          purchase.amountCents === avatar.priceCents
        );
      })
      .map((purchase) => purchase.avatarId),
  );
}

export function availability(
  purchases: readonly AvatarPurchase[],
  userId: string,
  avatarId: AvatarId,
) {
  const avatar = AVATARS.find((item) => item.id === avatarId)!;
  if (avatar.priceCents === 0) return "free";
  if (ownedAvatarIds(purchases, userId).has(avatarId)) return "owned";
  if (
    purchasesForUser(purchases, userId).some(
      (purchase) =>
        purchase.avatarId === avatarId && purchase.status === "pending",
    )
  )
    return "pending";
  return "available";
}

export const purchaseLabels: Record<PurchaseStatus, string> = {
  pending: "Paiement en attente",
  paid: "Payé",
  failed: "Paiement échoué",
  refunded: "Remboursé",
};
