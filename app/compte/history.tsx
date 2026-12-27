import Link from "next/link";
import { AVATARS, euro } from "../avatars/catalog";
import { purchaseLabels, type AvatarPurchase } from "../avatars/purchases";

export default function History({
  purchases,
}: {
  purchases: AvatarPurchase[];
}) {
  return (
    <section className="box-visai">
      <h2>Historique</h2>
      {!purchases.length ? (
        <p>Vous n’avez pas encore acheté d’avatar.</p>
      ) : (
        <div className="purchase-history">
          <table>
            <caption className="is-sr-only">
              Achats individuels d’avatars
            </caption>
            <thead>
              <tr>
                <th scope="col">Avatar</th>
                <th scope="col">Montant</th>
                <th scope="col">Date</th>
                <th scope="col">Statut</th>
                <th scope="col">Reçu</th>
              </tr>
            </thead>
            <tbody>
              {purchases.map((purchase) => (
                <tr key={purchase.id}>
                  <th scope="row">
                    {
                      AVATARS.find((item) => item.id === purchase.avatarId)
                        ?.name
                    }
                  </th>
                  <td>{euro(purchase.amountCents)}</td>
                  <td>
                    <time dateTime={purchase.createdAt}>
                      {new Intl.DateTimeFormat("fr-FR", {
                        timeZone: "Europe/Paris",
                      }).format(new Date(purchase.createdAt))}
                    </time>
                  </td>
                  <td>{purchaseLabels[purchase.status]}</td>
                  <td>
                    {purchase.receiptUrl?.startsWith(
                      "https://pay.stripe.com/receipts/",
                    ) ? (
                      <a
                        href={purchase.receiptUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Voir le reçu
                      </a>
                    ) : (
                      "Indisponible"
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <Link href="/compte/boutique" className="button is-outline">
        Voir la boutique
      </Link>
    </section>
  );
}
