import { AVATARS } from "../avatars/catalog";
import type { AvatarPurchase, PurchaseStatus } from "../avatars/purchases";

export const previewUserId = "local-preview";

export function previewPurchases(): AvatarPurchase[] {
  if (process.env.NODE_ENV !== "development") return [];
  // Server-side fixtures only. No account or ownership is stored in the browser.
  // Example VISAI_PREVIEW_ORDERS=maya:paid,alex:pending,samir:failed,aisha:refunded
  const statuses: PurchaseStatus[] = ["paid", "pending", "failed", "refunded"];
  return (process.env.VISAI_PREVIEW_ORDERS ?? "")
    .split(",")
    .flatMap((entry, index) => {
      const [avatarId, status] = entry.split(":");
      const avatar = AVATARS.find(
        (item) => item.id === avatarId && item.priceCents > 0,
      );
      if (!avatar || !statuses.includes(status as PurchaseStatus)) return [];
      return [
        {
          id: "preview-" + index,
          userId: previewUserId,
          avatarId: avatar.id,
          amountCents: avatar.priceCents,
          currency: "eur" as const,
          createdAt: "2026-12-27T12:00:00Z",
          status: status as PurchaseStatus,
          verified: status === "paid",
        },
      ];
    });
}
