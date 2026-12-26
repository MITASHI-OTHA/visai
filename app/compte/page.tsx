import Link from "next/link";
export const metadata = { title: "Mon compte · Visai" };
export default function Account() {
  return (
    <main className="container account">
      <section className="offer">
        <span className="inline-meta">
          <span className="dot" /> Mode démo · Aucune session active
        </span>
        <h1>Mon compte</h1>
        <p>Profil fictif · demo@example.com</p>
        <h2>Visai Gratuit</h2>
        <p>
          Nova, Onyx et Luna sont accessibles sans compte et sans carte
          bancaire.
        </p>
        <Link className="button is-visai" href="/#avatars">
          Essayer les avatars
        </Link>
        <h2>Premium</h2>
        <p>
          Les achats et la gestion des abonnements ne sont pas encore
          disponibles.
        </p>
        <Link className="text-link" href="/#tarifs">
          Comparer les offres →
        </Link>
        <Link className="button is-outline" href="/connexion">
          Quitter la démo
        </Link>
      </section>
    </main>
  );
}
