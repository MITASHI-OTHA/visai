"use client";
import Link from "next/link";
import { useRef, useState } from "react";

function Brand() {
  return (
    <Link href="/#accueil" className="wordmark" aria-label="Visai, accueil">
      <img src="/visai.png" alt="" />
      <span>
        vis<em>ai</em>
      </span>
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <header
      className="topbar"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(false);
      }}
    >
      <nav className="container nav-shell" aria-label="Navigation principale">
        <Brand />
        <div id="navItems" className={"nav-items" + (open ? " open" : "")}>
          <Link href="/#fonctionnalites">Fonctionnalités</Link>
          <Link href="/#avatars">Avatars</Link>
          <Link href="/compte/boutique">Boutique</Link>
          <Link href="/#faq">FAQ</Link>
          <Link className="mobile-login" href="/connexion">
            Connexion
          </Link>
        </div>
        <div className="nav-actions">
          <Link className="text-link" href="/connexion">
            Connexion
          </Link>
          <Action kind="install" className="button is-visai">
            <i className="fa-brands fa-chrome" aria-hidden="true" /> Installer
            Visai
          </Action>
          <button
            ref={toggle}
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="navItems"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? "×" : "☰"}
          </button>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <Brand />
        <small>© Visai 2026</small>
        <div className="footer-links">
          <Link href="/#faq">FAQ</Link>
          <Link href="/compte/boutique">Boutique</Link>
          <Link href="/compte">Mon compte</Link>
          <Link href="/confidentialite">Politique de confidentialité</Link>
        </div>
      </div>
    </footer>
  );
}

export function Action({
  kind,
  className,
  children,
}: {
  kind: "install" | "premium";
  className: string;
  children: React.ReactNode;
}) {
  const modal = useRef<HTMLDialogElement>(null);
  const install = kind === "install";
  return (
    <>
      <button
        className={className}
        aria-haspopup="dialog"
        onClick={() => modal.current?.showModal()}
      >
        {children}
      </button>
      <dialog
        className="dialog"
        ref={modal}
        aria-label={install ? "Installer Visai" : "Visai Premium"}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <button
            className="close"
            aria-label="Fermer"
            onClick={() => modal.current?.close()}
          >
            ×
          </button>
          {install ? (
            <>
              <h2>Installer Visai</h2>
              <p>
                L’extension est en attente de validation par Google. Le lien
                officiel Chrome Web Store sera ajouté après sa publication.
              </p>
              <p>
                Pour une installation manuelle à partir d’une archive de test,
                décompressez-la. Dans Chrome, ouvrez{" "}
                <strong>chrome://extensions</strong>, activez le mode
                développeur puis choisissez « Charger l’extension non empaquetée
                ». Sélectionnez le dossier contenant manifest.json.
              </p>
              <button
                className="button is-visai"
                onClick={() => modal.current?.close()}
              >
                Compris
              </button>
            </>
          ) : (
            <>
              <h2>Visai Premium</h2>
              <p>
                Chaque avatar payant s’achète une seule fois et reste associé à
                votre compte. Consultez la boutique pour connaître les prix
                individuels. Les achats ne sont pas encore ouverts.
              </p>
              <Link
                className="button is-visai"
                href="/inscription?retour=/compte/boutique"
                onClick={() => modal.current?.close()}
              >
                Créer un compte
              </Link>
            </>
          )}
        </div>
      </dialog>
    </>
  );
}
