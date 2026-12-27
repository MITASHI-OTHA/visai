import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { authLink, sections } from "../auth/paths";
import { logout } from "../auth/session";
import { Extension, Profile } from "./controls";
import { AVATARS, type AvatarId } from "../avatars/catalog";
import { ownedAvatarIds, purchasesForUser } from "../avatars/purchases";
import { previewPurchases, previewUserId } from "./preview-purchases";
import Shop from "./shop";
import History from "./history";

function Icon({ name }: { name: string }) {
  return <i aria-hidden className={"fa-solid fa-" + name} />;
}
function Catalog({ owned }: { owned: ReadonlySet<AvatarId> }) {
  return (
    <>
      <p>
        Vos trois robots gratuits et les avatars achetés. Choisissez votre
        avatar actif dans l’extension.
      </p>
      <div className="collection">
        {AVATARS.filter((avatar) => !avatar.human || owned.has(avatar.id)).map(
          (avatar) => (
            <article className="tile-visai" key={avatar.id}>
              <div className="avatar-image">
                <img
                  className={avatar.human ? "human" : ""}
                  src={avatar.image}
                  alt=""
                />
              </div>
              <div>
                <h2>{avatar.name}</h2>
                <small className="mint">
                  <Icon name="check" />{" "}
                  {avatar.human ? "Déjà acheté" : "Gratuit"}
                </small>
              </div>
            </article>
          ),
        )}
      </div>
      <Link className="button is-outline" href="/compte/boutique">
        Découvrir la boutique
      </Link>
    </>
  );
}

export default async function Account({ path }: { path: string }) {
  const login = authLink("/connexion", path);
  if (process.env.NODE_ENV !== "development") redirect(login);
  if ((await cookies()).get("visai-preview")?.value !== "open")
    redirect(login + (login.includes("?") ? "&" : "?") + "session=expiree");
  const purchases = purchasesForUser(previewPurchases(), previewUserId);
  const owned = ownedAvatarIds(purchases, previewUserId);
  const current = sections.find((s) => s.path === path)!;
  return (
    <main className="container portal dashboard">
      <aside className="side-nav">
        <div className="identity">
          <img src="/Nova.png" alt="" />
          <div>
            <strong>Mon compte</strong>
            <small className="mint">{3 + owned.size} avatars disponibles</small>
          </div>
        </div>
        <nav aria-label="Mon compte">
          {sections.map((s) => (
            <Link
              aria-current={s.path === path ? "page" : undefined}
              href={s.path}
              key={s.path}
            >
              <Icon name={s.icon} />
              {s.label}
            </Link>
          ))}
        </nav>
        <form action={logout}>
          <button className="plain">
            <Icon name="arrow-right-from-bracket" /> Déconnexion
          </button>
        </form>
      </aside>
      <section className="workspace">
        <span className="eyebrow">
          <span className="dot" /> Aperçu local · Données fictives
        </span>
        <h1>{current.label}</h1>
        {path === "/compte" && (
          <div className="plan-card">
            <h2>Votre collection</h2>
            <p>
              3 avatars gratuits · {owned.size} avatar
              {owned.size === 1 ? "" : "s"} acheté{owned.size === 1 ? "" : "s"}
            </p>
            <Link href="/compte/boutique">Découvrir la boutique →</Link>
          </div>
        )}
        {path === "/compte" && (
          <div className="shortcuts">
            {sections.slice(1).map((s) => (
              <Link className="box-visai" href={s.path} key={s.path}>
                <Icon name={s.icon} />
                <h2>{s.label}</h2>
                <p>
                  {
                    (
                      {
                        "/compte/boutique": "Les cinq avatars à l’unité",
                        "/compte/avatars":
                          3 + owned.size + " avatars disponibles",
                        "/compte/achats": "Historique et reçus",
                        "/compte/extension": "Associer Visai à Chrome",
                        "/compte/profil": "E-mail et mot de passe",
                      } as Record<string, string>
                    )[s.path]
                  }
                </p>
              </Link>
            ))}
          </div>
        )}
        {path === "/compte/avatars" && <Catalog owned={owned} />}
        {path === "/compte/extension" && <Extension />}
        {path === "/compte/profil" && <Profile />}
        {path === "/compte/boutique" && (
          <Shop purchases={purchases} userId={previewUserId} />
        )}
        {path === "/compte/achats" && <History purchases={purchases} />}
      </section>
    </main>
  );
}
