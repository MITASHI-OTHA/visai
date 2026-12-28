"use client";

import { useEffect, useRef, useState } from "react";
import "./loader.css";

const STEP = 1100; // temps de lecture de chaque message (ms)
const MAX = 9000; // au-delà, on n'attend plus les images de la page (ms)
const MESSAGES = [
  "Réveil de Nova",
  "Calibrage du regard",
  "Synchronisation",
  "Nova est en ligne",
];

const VOLUME = 0.2;

// Bips de console rétro : une note par case de la barre, puis un petit jingle.
// Si le navigateur bloque le son, le loader reste muet jusqu'au premier clic
// ou à la première touche.
function createBeeps() {
  if (!window.AudioContext) return null;
  const ctx = new AudioContext();
  const beep = (frequency: number, delay = 0, length = 0.07) => {
    if (ctx.state !== "running") return;
    const at = ctx.currentTime + 0.01 + delay;
    const note = ctx.createOscillator();
    const gain = ctx.createGain();
    note.type = "square";
    note.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(VOLUME, at + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + length);
    note.connect(gain).connect(ctx.destination);
    note.start(at);
    note.stop(at + length + 0.02);
  };
  const unlock = () => {
    ctx.resume().catch(() => {});
  };
  addEventListener("click", unlock);
  addEventListener("keydown", unlock);
  return {
    cell(index: number) {
      const semitones = [0, 2, 4, 7, 9][index % 5] + 12 * Math.floor(index / 5);
      beep(262 * 2 ** (semitones / 12));
    },
    end() {
      [1047, 1319, 1568].forEach((f, i) => beep(f, i * 0.075, 0.09));
      beep(2093, 0.225, 0.35);
    },
    close() {
      removeEventListener("click", unlock);
      removeEventListener("keydown", unlock);
      if (ctx.state !== "closed") ctx.close().catch(() => {});
    },
  };
}

function runLoader(el: HTMLElement, onDone: () => void) {
  const root = document.documentElement;
  const cells = [...el.querySelectorAll<HTMLElement>(".vl-bar i")];
  const msg = el.querySelector<HTMLElement>(".vl-msg");
  const pct = el.querySelector<HTMLElement>(".vl-pct");
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const timers: ReturnType<typeof setTimeout>[] = [];
  const final = MESSAGES.length - 1;
  const start = performance.now();
  let pos = 0; // avancement, en nombre de messages
  let last = start;
  let step = -1;
  let raf = 0;
  let heard = 0;
  const beeps = createBeeps();

  const tick = (now: number) => {
    pos += Math.max(0, now - last) / STEP;
    last = now;
    // Page pas encore chargée : on patiente avant « Nova est en ligne »
    const loaded = document.readyState === "complete" || now - start > MAX;
    if (!loaded) pos = Math.min(pos, final - 0.02);

    const current = Math.min(final, Math.floor(pos));
    if (current !== step) {
      step = current;
      msg.textContent = MESSAGES[step];
      if (!calm)
        msg.animate(
          [
            { opacity: 0.4, transform: "translateY(5px)" },
            { opacity: 1, transform: "none" },
          ],
          180,
        );
    }
    const shown = Math.min(100, (pos / final) * 100);
    const lit = Math.floor(shown / 5);
    for (; heard < lit; heard++) beeps?.cell(heard);
    cells.forEach((cell, i) => {
      cell.className = i < lit ? "on" : i === lit ? "head" : "";
    });
    pct.textContent = Math.floor(shown) + "%";
    if (pos < final) {
      raf = requestAnimationFrame(tick);
      return;
    }

    el.classList.add("ready");
    beeps?.end();
    timers.push(
      setTimeout(() => {
        el.classList.add("open");
        root.classList.remove("vl-lock");
      }, STEP),
    );
    timers.push(
      setTimeout(() => {
        beeps?.close();
        onDone();
      }, STEP + 1150),
    );
  };

  root.classList.add("vl-lock");
  raf = requestAnimationFrame(tick);

  return () => {
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    beeps?.close();
    root.classList.remove("vl-lock");
    el.classList.remove("ready", "open");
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
            <span className="vl-msg">Réveil de Nova</span>
            <span className="vl-pct">0%</span>
          </div>
        </div>
      </div>
    </>
  );
}
