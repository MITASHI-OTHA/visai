"use client";
import { useId, useRef } from "react";
import { euro, paidAvatars } from "../avatars/catalog";
import PriceCoin from "../avatars/price-coin";
import { availability, type AvatarPurchase } from "../avatars/purchases";

function ShopCard({
  avatar,
  state,
}: {
  avatar: (typeof paidAvatars)[number];
  state: ReturnType<typeof availability>;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const owned = state === "owned";
  const pending = state === "pending";
  return (
    <article className="tile-visai shop-item">
      <div className="avatar-image">
        <img className="human" src={avatar.image} alt="" />
      </div>
      <div className="shop-body">
        <div className="shop-heading">
          <h2>{avatar.name}</h2>
          <PriceCoin cents={avatar.priceCents} />
        </div>
        <button
          className={"button " + (owned || pending ? "is-outline" : "is-visai")}
          disabled={owned || pending}
          aria-label={
            owned
              ? avatar.name + " · Déjà acheté"
              : pending
                ? avatar.name + " · Paiement en attente"
                : "Acheter " + avatar.name
          }
          onClick={() => dialog.current?.showModal()}
        >
          {owned ? "Déjà acheté" : pending ? "Paiement en attente" : "Acheter"}
        </button>
      </div>
      <dialog
        className="dialog shop-confirm"
        ref={dialog}
        aria-labelledby={titleId}
      >
        <h2 id={titleId}>Acheter {avatar.name}</h2>
        <p>
          Vous avez choisi <strong>{avatar.name}</strong> pour un montant de{" "}
          <strong>{euro(avatar.priceCents)}</strong>.
        </p>
        <p>
          Achat unique associé à votre compte. Cet achat concerne uniquement cet
          avatar, sans abonnement.
        </p>
        <p>
          Les paiements seront ouverts après validation du parcours et de la
          compatibilité avec l’extension.
        </p>
        <div className="portal-actions">
          <button
            className="button is-outline"
            onClick={() => dialog.current?.close()}
          >
            Annuler
          </button>
          <button className="button is-visai" disabled>
            Confirmer l’achat · {euro(avatar.priceCents)}
          </button>
        </div>
      </dialog>
    </article>
  );
}

export default function Shop({
  purchases,
  userId,
}: {
  purchases: AvatarPurchase[];
  userId: string;
}) {
  return (
    <>
      <p>
        Choisissez vos compagnons, un par un. Chaque avatar acheté rejoint votre
        collection.
      </p>
      <p>Prix en euros · achat unique</p>
      <div className="collection shop-list">
        {paidAvatars.map((avatar) => (
          <ShopCard
            key={avatar.id}
            avatar={avatar}
            state={availability(purchases, userId, avatar.id)}
          />
        ))}
      </div>
    </>
  );
}
