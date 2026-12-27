"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition, type FormEvent } from "react";
import { preview } from "./session";
import { authLink } from "./paths";

const modes = {
  connexion: [
    "Connexion",
    "Retrouvez vos avatars et gérez votre extension.",
    "Se connecter",
  ],
  inscription: [
    "Créer un compte",
    "Retrouvez les avatars achetés individuellement avec votre compte Visai.",
    "Créer mon compte",
  ],
  "mot-de-passe-oublie": [
    "Mot de passe oublié",
    "Indiquez votre adresse pour demander un lien de réinitialisation.",
    "Demander un lien",
  ],
  reinitialisation: [
    "Nouveau mot de passe",
    "Choisissez un nouveau mot de passe pour votre compte.",
    "Réinitialiser le mot de passe",
  ],
  "verification-email": [
    "Vérifiez votre e-mail",
    "Pour terminer votre inscription, ouvrez le lien de confirmation dans votre boîte de réception.",
    "Simuler la vérification",
  ],
};
export type Mode = keyof typeof modes;
const dev = process.env.NODE_ENV === "development";

function Password({
  confirm = false,
  login = false,
}: {
  confirm?: boolean;
  login?: boolean;
}) {
  const [show, setShow] = useState(false);
  const id = confirm ? "confirmation" : "password";
  return (
    <div>
      <label htmlFor={id}>
        {confirm ? "Confirmer le mot de passe" : "Mot de passe"}
      </label>
      <div className="control-wrap">
        <i aria-hidden className="fa-solid fa-lock" />
        <input
          id={id}
          type={show ? "text" : "password"}
          autoComplete="off"
          placeholder={login || confirm ? "••••••••" : "8 caractères minimum"}
          minLength={login ? 1 : 8}
          required
        />
        <button
          type="button"
          className="reveal"
          aria-label={
            (show ? "Masquer" : "Afficher") +
            (confirm ? " la confirmation" : " le mot de passe")
          }
          onClick={() => setShow(!show)}
        >
          <i
            aria-hidden
            className={"fa-solid fa-eye" + (show ? "-slash" : "")}
          />
        </button>
      </div>
    </div>
  );
}

export default function AuthForm({
  mode,
  next,
  expired,
  reset,
}: {
  mode: Mode;
  next: string;
  expired: boolean;
  reset: boolean;
}) {
  const [pending, start] = useTransition();
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const router = useRouter();
  const link = (path: string) => authLink(path, next);
  const login = mode === "connexion",
    signup = mode === "inscription",
    recover = mode === "mot-de-passe-oublie",
    verify = mode === "verification-email";
  const [title, subtitle, submit] = modes[mode];
  function handle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!dev || pending) return;
    const fields = event.currentTarget.elements;
    const password = fields.namedItem("password") as HTMLInputElement | null;
    const confirmation = fields.namedItem(
      "confirmation",
    ) as HTMLInputElement | null;
    if (confirmation && password?.value !== confirmation.value) {
      setError("Les mots de passe ne correspondent pas.");
      confirmation.focus();
      return;
    }
    setError("");
    start(async () => {
      if (login || verify) await preview(next);
      else if (signup) router.push(link("/verification-email"));
      else if (recover) setSent(true);
      else
        router.push(
          link("/connexion") + (next === "/compte" ? "?" : "&") + "reset=ok",
        );
    });
  }
  return (
    <div className="access-content">
      <span className="eyebrow">
        <i aria-hidden className="fa-regular fa-user" /> Espace Visai
      </span>
      <h1>{title}</h1>
      <p>{subtitle}</p>
      {expired && login && (
        <p role="alert">
          Votre session a expiré. Reconnectez-vous pour continuer.
        </p>
      )}
      {reset && login && (
        <p role="status">
          Réinitialisation simulée. Vous pouvez vous reconnecter.
        </p>
      )}
      <form onSubmit={handle} autoComplete="off" onChange={() => setError("")}>
        <fieldset disabled={!dev || pending} aria-busy={pending}>
          {!verify && mode !== "reinitialisation" && (
            <div>
              <label htmlFor="email">Adresse e-mail</label>
              <div className="control-wrap">
                <i aria-hidden className="fa-regular fa-envelope" />
                <input
                  type="email"
                  autoComplete="off"
                  id="email"
                  required
                  placeholder="vous@exemple.fr"
                />
              </div>
            </div>
          )}
          {(login || signup || mode === "reinitialisation") && (
            <Password login={login} />
          )}
          {(signup || mode === "reinitialisation") && <Password confirm />}
          {login && (
            <Link className="forgot" href={link("/mot-de-passe-oublie")}>
              Mot de passe oublié ?
            </Link>
          )}
          {error && <p role="alert">{error}</p>}
          {dev && sent && (
            <p role="status">Envoi simulé. Aucun e-mail n’a été envoyé.</p>
          )}
          {dev && recover && sent ? (
            <Link className="button is-visai" href={link("/reinitialisation")}>
              Ouvrir le lien simulé
            </Link>
          ) : (
            <button className="button is-visai" type="submit">
              {pending
                ? "Chargement…"
                : verify && !dev
                  ? "Vérifier mon adresse"
                  : submit}
              <i aria-hidden className="fa-solid fa-arrow-right" />
            </button>
          )}
          {verify && dev && (
            <button
              type="button"
              className="plain"
              onClick={() => setSent(true)}
            >
              Renvoyer le lien
            </button>
          )}
        </fieldset>
      </form>
      <p className="access-alt">
        {login ? (
          <>
            Pas encore de compte ?{" "}
            <Link href={link("/inscription")}>S’inscrire</Link>
          </>
        ) : (
          <Link href={link("/connexion")}>Retour à la connexion</Link>
        )}
      </p>
      <small className="access-notice">
        <i aria-hidden className="fa-solid fa-circle-info" />
        {dev
          ? "Aperçu local · Utilisez des données fictives. Aucun e-mail envoyé, aucun mot de passe enregistré."
          : "L’espace compte sera disponible prochainement. Vous pouvez utiliser Visai Gratuit sans inscription."}
      </small>
    </div>
  );
}
