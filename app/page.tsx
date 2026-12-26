import { Action } from "./navigation";
import Showcase from "./showcase";
export default function Home() {
  return (
    <main id="accueil">
      <Showcase>
        <div className="trust-strip">
          <div className="container trust-inner">
            <div className="trust-unit">
              <i className="fa-solid fa-lock" aria-hidden="true"></i>
              <span>
                <strong>Confidentialité</strong> · Pas de stockage des échanges
              </span>
            </div>
            <div className="trust-unit">
              <i className="fa-brands fa-chrome" aria-hidden="true"></i>
              <span>
                <strong>Chrome</strong> · Installation en extension
              </span>
            </div>
            <div className="trust-unit">
              <i className="fa-solid fa-user-check" aria-hidden="true"></i>
              <span>
                <strong>Libre d’accès</strong> · Gratuit sans inscription
              </span>
            </div>
          </div>
        </div>
        <section className="section" id="fonctionnalites">
          <div className="container">
            <div className="section-heading">
              <div>
                <h2>Une présence à vos côtés.</h2>
                <p>
                  Que vous préfériez parler ou écrire, Visai suit le rythme de
                  votre conversation.
                </p>
              </div>
            </div>
            <div className="feature-grid">
              <article className="feature">
                <div className="feature-icon">
                  <i className="fa-solid fa-wave-square" aria-hidden="true"></i>
                </div>
                <h3>Un avatar qui vous parle</h3>
                <p>
                  La bouche suit localement les sons de la voix grâce à une
                  estimation des visèmes, avec des expressions et mouvements
                  naturels.
                </p>
              </article>
              <article className="feature">
                <div className="feature-icon">
                  <i className="fa-solid fa-keyboard" aria-hidden="true"></i>
                </div>
                <h3>Une conversation animée</h3>
                <p>
                  L’avatar tape pendant la réponse écrite, s’arrête à la fin et
                  reprend après une pause de recherche. Avec des petits
                  bruitages personnalisables.
                </p>
              </article>
              <article className="feature">
                <div className="feature-icon">
                  <i
                    className="fa-solid fa-window-restore"
                    aria-hidden="true"
                  ></i>
                </div>
                <h3>Toujours au premier plan</h3>
                <p>
                  Gardez la facecam visible pendant que vous travaillez, grâce à
                  l’épinglage. Chrome peut demander une interaction pour
                  l’autoriser.
                </p>
              </article>
            </div>
          </div>
        </section>
      </Showcase>
      <section className="section" id="tarifs">
        <div className="container">
          <div className="pricing-top">
            <h2>Commencez gratuitement.</h2>
            <p>
              Les fonctionnalités essentielles sans inscription. Plus de
              personnalisation avec Premium.
            </p>
          </div>
          <div className="offers">
            <article className="offer">
              <h3>Visai Gratuit</h3>
              <div className="price">0 €</div>
              <div className="sub">
                Pour découvrir une conversation plus vivante.
              </div>
              <ul>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i> Trois
                  avatars robots : Nova, Onyx et Luna
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>{" "}
                  Conversations vocales et écrites
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>{" "}
                  Facecam épinglée et effets sonores
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i> Aucun
                  compte requis
                </li>
              </ul>
              <Action className="button is-outline" kind="install">
                Installer gratuitement
              </Action>
            </article>
            <article className="offer paid">
              <h3>
                <i
                  className="fa-solid fa-crown"
                  style={{ color: "var(--gold)", fontSize: 19 }}
                  aria-hidden="true"
                ></i>{" "}
                Visai Premium
              </h3>
              <div className="price small">Tarif à définir</div>
              <div className="sub">
                Une expérience encore plus personnalisable.
              </div>
              <ul>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i> Tout
                  le contenu gratuit
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>{" "}
                  Avatars humains semi-réalistes
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>{" "}
                  Import de modèles VRM et GLB
                </li>
                <li>
                  <i className="fa-solid fa-check" aria-hidden="true"></i>{" "}
                  Personnalisation des avatars humains
                </li>
              </ul>
              <Action className="button is-visai" kind="premium">
                Découvrir Premium
              </Action>
            </article>
          </div>
        </div>
      </section>
      <section className="section" id="faq">
        <div className="container faq-wrap">
          <div className="side">
            <h2>Vos questions.</h2>
            <p>Ce qu’il faut savoir pour découvrir Visai.</p>
          </div>
          <div>
            <details className="faq-item" open>
              <summary>Visai fonctionne-t-il avec mon assistant IA ?</summary>
              <p>
                La v0.11.5 fonctionne avec ChatGPT. Claude, Gemini, DeepSeek et
                d’autres assistants font partie des pistes d’évolution, mais ne
                sont pas encore pris en charge.
              </p>
            </details>
            <details className="faq-item">
              <summary>Faut-il créer un compte ?</summary>
              <p>
                Non pour la version gratuite. Le futur espace Premium
                nécessitera un compte Visai pour retrouver les droits associés à
                votre achat.
              </p>
            </details>
            <details className="faq-item">
              <summary>Mes conversations sont-elles envoyées à Visai ?</summary>
              <p>
                Le moteur actuel fonctionne localement et Visai ne stocke pas
                vos conversations. Vos échanges restent soumis au fonctionnement
                de votre fournisseur IA.
              </p>
            </details>
            <details className="faq-item">
              <summary>
                Puis-je utiliser Visai pendant que je travaille ailleurs ?
              </summary>
              <p>
                Oui, la fenêtre peut être épinglée au premier plan grâce au mode
                Picture-in-Picture de Chrome, sous réserve de ses restrictions
                et de celles de votre système.
              </p>
            </details>
            <details className="faq-item">
              <summary>Les avatars Premium sont-ils déjà en vente ?</summary>
              <p>
                Non. La gestion des comptes, du paiement et des abonnements fait
                partie de la prochaine phase de développement du site.
              </p>
            </details>
          </div>
        </div>
      </section>
      <section className="bottom-cta">
        <div className="container bottom-panel">
          <div>
            <h2>Il est temps de rencontrer votre IA.</h2>
            <p>Découvrez Nova, votre premier compagnon Visai.</p>
          </div>
          <Action className="button is-visai" kind="install">
            <i className="fa-brands fa-chrome" aria-hidden="true"></i> Installer
            Visai
          </Action>
        </div>
      </section>
    </main>
  );
}
