"use client";

import { useEffect, useRef, useState } from "react";
import "./loader.css";

const MAX = 9000; // au-delà, on n'attend plus les images de la page (ms)
const VOICE = "/nova-voice.mp3"; // fichier à placer dans le dossier public/
const VOLUME = 0.6;
// [seconde où Nova prononce le texte, avancement de la barre, texte affiché]
// Les temps et LIPS sont calés sur nova-voice.mp3 : à refaire si le fichier audio change
const STEPS: [number, number, string][] = [
  [0.33, 0, "Réveil de Nova"],
  [1.71, 33, "Calibrage du regard"],
  [3.23, 66, "Synchronisation"],
  [4.62, 100, "Nova est en ligne"],
];
const END = 5.75; // fin de l'audio (s)
// Ouverture de la bouche, un chiffre (0 à 9) toutes les 50 ms
const LIPS =
  "0000000247568877788525200000000000377941576057386254310000000000052008998263004520000000000039974657005877664200000";

type VoiceState = "idle" | "playing" | "blocked" | "off";

function runLoader(el: HTMLElement, onDone: () => void) {
  const root = document.documentElement;
  const $ = (s: string) => el.querySelector<HTMLElement>(s);
  const cells = [...el.querySelectorAll<HTMLElement>(".vl-bar i")];
  const lips = [...el.querySelectorAll<SVGRectElement>(".vl-mouth rect")];
  const msg = $(".vl-msg"),
    pct = $(".vl-pct"),
    btn = $(".vl-voice");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const start = performance.now();
  let pos = 0; // position dans le scénario (s) : suit le son s'il joue, sinon le temps réel
  let last = start,
    moved = start,
    step = -1,
    holding = false,
    closed = false,
    raf = 0;

  // --- Voix : le navigateur peut la bloquer tant que le visiteur n'a pas interagi ---
  const audio = new Audio(VOICE);
  audio.preload = "auto";
  audio.volume = VOLUME;
  let state: VoiceState = "idle";
  try {
    if (localStorage.getItem("visai-voice") === "off") state = "off";
  } catch {}
  const setState = (s: VoiceState) => {
    state = s;
    el.classList.toggle("speaking", s === "playing");
    if (s !== "playing")
      lips.forEach((r) => {
        r.style.transform = "";
      });
    btn.hidden = s === "idle";
    btn.textContent = s === "playing" ? "Couper la voix" : "Activer la voix";
  };
  const remember = (v: "on" | "off") => {
    try {
      localStorage.setItem("visai-voice", v);
    } catch {}
  };
  const speak = () => {
    if (closed || holding) return;
    audio.play().catch((e) => {
      if (e.name === "NotAllowedError" && !closed) setState("blocked");
    });
  };
  audio.onplaying = () => {
    if (closed || holding || state === "off") {
      audio.pause();
      return;
    }
    if (state === "playing") return;
    // Voix activée en cours de route : on reprend au début du message affiché
    const from = step < 0 ? 0 : STEPS[step][0];
    if (Math.abs(audio.currentTime - from) > 0.3) audio.currentTime = from;
    pos = Math.max(from, audio.currentTime);
    moved = performance.now();
    setState("playing");
  };
  audio.onended = () => {
    pos = END;
    setState("idle");
  };
  const onClick = (e: MouseEvent) => {
    if (closed) return;
    if (btn.contains(e.target as Node)) {
      if (state === "playing") {
        audio.pause();
        remember("off");
        setState("off");
      } else {
        remember("on");
        setState("idle");
        speak();
      }
    } else if (state === "blocked") speak();
  };
  const onKey = (e: KeyboardEvent) => {
    if (state === "blocked" && !btn.contains(e.target as Node)) speak();
  };
  el.addEventListener("click", onClick);
  addEventListener("keydown", onKey);
  setState(state);
  if (state !== "off") speak();

  const tick = (now: number) => {
    const dt = Math.max(0, now - last) / 1000;
    last = now;
    const final = STEPS[STEPS.length - 1][0];
    const ready = document.readyState === "complete" || now - start > MAX;

    if (holding) {
      if (ready) {
        holding = false;
        if (state === "playing") audio.play().catch(() => setState("blocked"));
        moved = now;
      }
    } else if (state === "playing") {
      if (audio.currentTime > pos) {
        pos = audio.currentTime;
        moved = now;
      } else if (now - moved > 1000) {
        audio.pause();
        setState("idle");
      } // son figé : on continue sans lui
    } else pos += dt;

    // Page pas encore chargée : on patiente avant d'annoncer « Nova est en ligne »
    if (!ready && !holding && pos > final - 0.2 && pos < final) {
      holding = true;
      audio.pause();
    }

    const s = STEPS.filter((x) => pos >= x[0]).length - 1;
    if (s !== step) {
      step = s;
      msg.textContent = STEPS[s][2];
      if (!calm)
        msg.animate(
          [
            { opacity: 0, transform: "translateY(5px)" },
            { opacity: 1, transform: "none" },
          ],
          180,
        );
    }
    const [t0, p0] = STEPS[Math.max(0, s)],
      [t1, p1] = STEPS[s + 1] || [END, 100];
    const shown =
      s < 0 ? 0 : p0 + (p1 - p0) * Math.min(1, (pos - t0) / (t1 - t0));
    const n = Math.floor(shown / 5);
    cells.forEach((c, i) => {
      c.className = i < n ? "on" : i === n ? "head" : "";
    });
    pct.textContent = Math.floor(shown) + "%";
    if (state === "playing") {
      const open = Number(LIPS[Math.floor(pos * 20)] || 0) / 9;
      lips.forEach((r, i) => {
        r.style.transform = `scaleY(${0.12 + open * [0.7, 0.9, 1.15, 0.9, 0.7][i]})`;
      });
    }
    if (pos < END) {
      raf = requestAnimationFrame(tick);
      return;
    }

    el.classList.add("ready");
    timers.push(
      setTimeout(() => {
        closed = true;
        audio.pause();
        el.classList.add("open");
        root.classList.remove("vl-lock");
      }, 450),
    );
    timers.push(setTimeout(onDone, 1600));
  };

  root.classList.add("vl-lock");
  raf = requestAnimationFrame(tick);

  return () => {
    closed = true;
    audio.pause();
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    el.removeEventListener("click", onClick);
    removeEventListener("keydown", onKey);
    root.classList.remove("vl-lock");
    el.classList.remove("ready", "open", "speaking");
  };
}

// Une seule lecture par chargement : pas de loader en revenant à l'accueil par un lien interne
let played = false;

export default function VisaiLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [done, setDone] = useState(() => played);

  useEffect(() => {
    if (!ref.current) return;
    return runLoader(ref.current, () => {
      played = true;
      setDone(true);
    });
  }, []);

  if (done) return null;
  return (
    <>
      <noscript>
        <style>{"#vl{display:none!important}"}</style>
      </noscript>
      <div id="vl" ref={ref} role="status" aria-label="Chargement de Visai">
        <div className="vl-half vl-top"></div>
        <div className="vl-half vl-bot"></div>
        <div className="vl-seam"></div>
        <div className="vl-stage" aria-hidden="true">
          <svg className="vl-nova" viewBox="0 0 240 212">
            <defs>
              <linearGradient id="vl-shell" x1=".2" y1="0" x2=".8" y2="1">
                <stop stopColor="#dcebe5" />
                <stop offset=".55" stopColor="#94b3a9" />
                <stop offset="1" stopColor="#3f6257" />
              </linearGradient>
              <linearGradient id="vl-part" x1="0" y1="0" x2="0" y2="1">
                <stop stopColor="#5b8d7e" />
                <stop offset="1" stopColor="#1f4439" />
              </linearGradient>
              <radialGradient id="vl-visor" cx=".38" cy=".25" r=".85">
                <stop stopColor="#26343a" />
                <stop offset=".5" stopColor="#0a1114" />
                <stop offset="1" stopColor="#040709" />
              </radialGradient>
              <radialGradient id="vl-halo">
                <stop stopColor="#4fe3ac" stopOpacity=".5" />
                <stop offset="1" stopColor="#4fe3ac" stopOpacity="0" />
              </radialGradient>
            </defs>
            {/* cou et épaules */}
            <rect
              x="100"
              y="164"
              width="40"
              height="28"
              rx="7"
              fill="url(#vl-part)"
            />
            <path
              d="M100 176h40M100 183h40"
              stroke="#0e161b"
              strokeOpacity=".45"
              strokeWidth="2"
            />
            <path
              d="M58 212c3-19 24-26 62-26s59 7 62 26z"
              fill="url(#vl-shell)"
            />
            <circle
              className="vl-lamp"
              cx="120"
              cy="201"
              r="6"
              fill="#4fe3ac"
            />
            {/* oreilles */}
            <rect
              x="27"
              y="66"
              width="24"
              height="54"
              rx="11"
              fill="url(#vl-part)"
            />
            <rect
              x="189"
              y="66"
              width="24"
              height="54"
              rx="11"
              fill="url(#vl-part)"
            />
            <rect
              className="vl-lamp"
              x="31"
              y="78"
              width="4"
              height="30"
              rx="2"
              fill="#4fe3ac"
            />
            <rect
              className="vl-lamp"
              x="205"
              y="78"
              width="4"
              height="30"
              rx="2"
              fill="#4fe3ac"
            />
            {/* tête et visière */}
            <ellipse cx="120" cy="91" rx="79" ry="83" fill="url(#vl-shell)" />
            <ellipse cx="120" cy="96" rx="63" ry="64" fill="#2c463e" />
            <ellipse cx="120" cy="97" rx="60" ry="61" fill="url(#vl-visor)" />
            <path
              d="M76 74c7-16 20-26 36-29"
              fill="none"
              stroke="#fff"
              strokeOpacity=".16"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* visage */}
            <g className="vl-eyes">
              <g className="vl-gaze">
                <ellipse cx="95" cy="90" rx="29" ry="20" fill="url(#vl-halo)" />
                <ellipse
                  cx="145"
                  cy="90"
                  rx="29"
                  ry="20"
                  fill="url(#vl-halo)"
                />
                <g className="vl-lid">
                  <ellipse cx="95" cy="90" rx="14" ry="8" fill="#6ff2c0" />
                  <ellipse cx="145" cy="90" rx="14" ry="8" fill="#6ff2c0" />
                </g>
              </g>
            </g>
            <g className="vl-mouth" fill="#a7e8d0">
              <rect x="104" y="117" width="4" height="12" rx="1" />
              <rect x="111" y="114" width="4" height="18" rx="1" />
              <rect x="118" y="112" width="4" height="22" rx="1" />
              <rect x="125" y="114" width="4" height="18" rx="1" />
              <rect x="132" y="117" width="4" height="12" rx="1" />
            </g>
            <path
              className="vl-smile"
              d="M105 119q15 13 30 0"
              fill="none"
              stroke="#a7e8d0"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </svg>
          <div className="vl-bar">
            {Array.from({ length: 20 }, (_, i) => (
              <i key={i} />
            ))}
          </div>
          <div className="vl-info">
            <span className="vl-msg">{"\u00a0"}</span>
            <span className="vl-pct">0%</span>
          </div>
        </div>
        <button type="button" className="vl-voice" hidden>
          Activer la voix
        </button>
      </div>
    </>
  );
}
