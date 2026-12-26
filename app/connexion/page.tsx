import Link from "next/link";
export const metadata = { title: "Connexion · Visai" };
export default function Login() {
  return (
    <main className="container account">
      <section className="offer">
        <span className="inline-meta">
          <span className="dot" /> Mode démo
        </span>
        <h1>Connexion à Visai</h1>
        <p>
          Découvrez le futur espace Premium. Cette simulation ne crée aucun
          compte et n’envoie aucun e-mail.
        </p>
        <form action="/compte" method="get" autoComplete="off">
          <div className="field">
            <label className="label" htmlFor="email">
              Adresse e-mail de démonstration
            </label>
            <input
              id="email"
              className="input"
              type="email"
              required
              defaultValue="demo@example.com"
              aria-describedby="hint"
            />
            <small id="hint">
              Utilisez l’adresse fictive proposée. Le champ reste sur cette
              page.
            </small>
          </div>
          <button className="button is-visai">Simuler la connexion</button>
        </form>
        <Link className="text-link" href="/">
          Retour à l’accueil
        </Link>
      </section>
    </main>
  );
}
