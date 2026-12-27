"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { logout } from "../auth/session";

export function Extension() {
  const [linked, setLinked] = useState(false);
  const [synced, setSynced] = useState(false);
  return (
    <section className="box-visai">
      <h2>Visai pour Chrome</h2>
      <p>
        Associez votre extension pour y retrouver vos droits. Cette opération ne
        nécessite aucun accès à vos conversations.
      </p>
      <p role="status">
        {!linked
          ? "Extension non associée"
          : synced
            ? "Droits synchronisés · Simulation"
            : "Extension associée · Synchronisation en attente"}
      </p>
      <div className="portal-actions">
        {linked && (
          <button className="button is-visai" onClick={() => setSynced(true)}>
            Synchroniser mes droits
          </button>
        )}
        <button
          className={"button " + (linked ? "is-outline" : "is-visai")}
          onClick={() => {
            setLinked(!linked);
            setSynced(false);
          }}
        >
          {linked ? "Dissocier" : "Simuler l’association"}
        </button>
      </div>
      <small>Cette démonstration ne communique pas avec Chrome.</small>
    </section>
  );
}

export function Profile() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [message, setMessage] = useState("");
  return (
    <>
      <section className="box-visai">
        <h2>Adresse e-mail</h2>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setMessage("Modification simulée. Aucune adresse enregistrée.");
          }}
        >
          <label htmlFor="new-email">Nouvelle adresse</label>
          <div className="portal-actions">
            <input
              type="email"
              autoComplete="off"
              required
              id="new-email"
              placeholder="vous@exemple.fr"
            />
            <button className="button is-visai">Mettre à jour</button>
          </div>
        </form>
        <p role="status">{message}</p>
        <Link href="/mot-de-passe-oublie?retour=/compte/profil">
          Réinitialiser mon mot de passe →
        </Link>
        <form action={logout}>
          <button className="button is-outline">Se déconnecter</button>
        </form>
      </section>
      <section className="box-visai">
        <h2>Suppression du compte</h2>
        <button
          className="plain danger"
          onClick={() => dialog.current?.showModal()}
        >
          Demander la suppression
        </button>
        <dialog className="dialog" ref={dialog} aria-labelledby="confirm-title">
          <h2 id="confirm-title">Confirmer la suppression ?</h2>
          <p>Cette simulation ne supprime aucune donnée.</p>
          <form method="dialog">
            <button className="button is-outline">Annuler</button>
            <button
              className="plain danger"
              onClick={() =>
                setMessage(
                  "Demande de suppression simulée. Aucune donnée supprimée.",
                )
              }
            >
              Confirmer la demande
            </button>
          </form>
        </dialog>
      </section>
    </>
  );
}
