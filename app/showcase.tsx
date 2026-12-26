"use client";
import { useState } from "react";
import { Action } from "./navigation";
const avatars = ["Nova", "Onyx", "Luna", "Aisha", "Daniel"].map((name) => ({
  name,
  human: name === "Aisha" || name === "Daniel",
}));
export default function Showcase({ children }: { children: React.ReactNode }) {
  const [avatar, setAvatar] = useState("Nova"),
    [voice, setVoice] = useState(false);
  const human = avatars.find((a) => a.name === avatar)?.human;
  function select(name: string) {
    setAvatar(name);
    const demo = document.getElementById("demo");
    demo?.focus({ preventScroll: true });
    demo?.scrollIntoView({ block: "center" });
  }
  return (
    <>
      <section className="hero-band">
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="inline-meta">
              <span className="dot"></span> Extension Chrome · Compatible
              ChatGPT
            </div>
            <h1>
              Donnez un visage
              <br />à votre <em>intelligence artificielle.</em>
            </h1>
            <p className="lead">
              Visai transforme vos conversations avec ChatGPT en une expérience
              plus vivante. Un avatar qui parle, réagit et écrit avec vous, sans
              quitter votre conversation.
            </p>
            <div className="cta-row">
              <Action className="button is-visai" kind="install">
                <i className="fa-brands fa-chrome" aria-hidden="true"></i>{" "}
                Installer gratuitement
              </Action>
              <a className="button is-outline" href="#demo">
                <i className="fa-solid fa-play" aria-hidden="true"></i> Voir
                l’aperçu
              </a>
            </div>
            <p className="footnote">
              <i className="fa-solid fa-user-shield" aria-hidden="true"></i>{" "}
              Sans compte pour commencer · Traitement local
            </p>
          </div>
          <div
            id="demo"
            tabIndex={-1}
            aria-label="Aperçu de Visai"
            className="experience"
          >
            <div className="demo-shell">
              <div className="demo-top">
                <span className="window-lights">
                  <span></span>
                  <span></span>
                  <span></span>
                </span>
                <span>Aperçu de l’expérience</span>
                <span>Visai</span>
              </div>
              <div className="demo-content">
                <div className="fake-chat">
                  <div className="chat-title">
                    <i
                      className="fa-solid fa-comment-dots"
                      aria-hidden="true"
                    ></i>{" "}
                    Conversation avec ChatGPT
                  </div>
                  <div className="chat-messages">
                    <div className="chat-user" id="chatQuestion">
                      {voice
                        ? "Salut Visai, comment ça va ?"
                        : "Explique-moi les bases de JavaScript."}
                    </div>
                    <div className="chat-answer">
                      <strong id="chatHeading">
                        {voice ? "Salut !" : "Bien sûr !"}
                      </strong>
                      <span id="chatText">
                        {voice
                          ? "Je suis ravi de te retrouver. De quoi veux-tu parler aujourd’hui ?"
                          : "JavaScript permet de créer des pages interactives et de donner vie à vos applications. Commençons par les variables…"}
                      </span>
                      {!voice && <span className="cursor" />}
                    </div>
                  </div>
                  <div className="fake-input">
                    <span>Votre conversation</span>
                    <span>
                      <i
                        className="fa-solid fa-arrow-up"
                        aria-hidden="true"
                      ></i>
                    </span>
                  </div>
                </div>
                <div
                  className={voice ? "facecam voice" : "facecam"}
                  id="facecam"
                >
                  <div className="face-head">
                    <div className="wordmark">
                      <img src="/visai.png" alt="" />
                      <span>
                        vis<em>ai</em>
                      </span>
                    </div>
                    <span>⌖ Épinglée</span>
                  </div>
                  <div className="face-stage">
                    <img
                      id="demoAvatar"
                      src={"/" + avatar + ".png"}
                      alt={avatar + ", avatar Visai"}
                      className={human ? "human" : ""}
                    />
                    <div className="bubble" aria-hidden="true">
                      <b>•</b>
                      <b>•</b>
                      <b>•</b>
                    </div>
                    <div className="wave" aria-hidden="true">
                      <i
                        style={
                          { "--h": "8px", "--d": "0s" } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          {
                            "--h": "18px",
                            "--d": ".15s",
                          } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          { "--h": "13px", "--d": ".3s" } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          { "--h": "24px", "--d": ".1s" } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          { "--h": "14px", "--d": ".4s" } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          { "--h": "19px", "--d": ".2s" } as React.CSSProperties
                        }
                      ></i>
                      <i
                        style={
                          { "--h": "7px", "--d": ".3s" } as React.CSSProperties
                        }
                      ></i>
                    </div>
                  </div>
                  <div className="face-footer">
                    <div>
                      <strong id="demoName">{avatar}</strong>
                      <small>
                        <span className="dot"></span>
                        <span id="demoState">
                          {voice ? "Parle…" : "Écrit…"}
                        </span>
                      </small>
                    </div>
                    <span className="face-setting">
                      <i className="fa-solid fa-gear" aria-hidden="true"></i>
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="demo-controls">
              <div
                role="group"
                aria-label="Mode de conversation"
                className="segmented"
              >
                <button
                  type="button"
                  onClick={() => setVoice(false)}
                  aria-pressed={!voice}
                >
                  <i className="fa-solid fa-keyboard" aria-hidden="true"></i>{" "}
                  Écrit
                </button>
                <button
                  type="button"
                  onClick={() => setVoice(true)}
                  aria-pressed={voice}
                >
                  <i className="fa-solid fa-microphone" aria-hidden="true"></i>{" "}
                  Vocal
                </button>
              </div>
              <span className="simulation-label">
                Démonstration visuelle · sans audio
              </span>
            </div>
          </div>
        </div>
      </section>
      {children}
      <section className="section avatars-section" id="avatars">
        <div className="container">
          <div className="section-heading">
            <div>
              <h2>À chacun son compagnon.</h2>
              <p>
                Choisissez l’avatar qui vous ressemble. Robots expressifs ou
                personnages humains semi-réalistes : découvrez une autre façon
                d’échanger.
              </p>
            </div>
            <a href="#tarifs" className="text-link">
              Comparer les offres →
            </a>
          </div>
          <div className="avatar-grid">
            {avatars.map(({ name, human }) => (
              <button
                key={name}
                className="avatar-card"
                aria-pressed={name === avatar}
                onClick={() => select(name)}
              >
                <span className="avatar-image">
                  <img
                    className={human ? "human" : ""}
                    src={"/" + name + ".png"}
                    alt=""
                  />
                  {human && <span className="premium">Premium</span>}
                </span>
                <span className="avatar-name">
                  <strong>{name}</strong>
                  <small>{human ? "Humain" : "Gratuit"}</small>
                </span>
              </button>
            ))}
          </div>
          <p className="avatars-note" id="avatarNote" aria-live="polite">
            Aperçu actuel · {avatar}. Sélectionnez un avatar pour le voir dans
            l’aperçu.
          </p>
        </div>
      </section>
    </>
  );
}
