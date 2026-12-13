"use client";

import { AnimatePresence, motion, useMotionValueEvent, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { extras } from "@/lib/content";
import Logo from "./Logo";
import { useSectionProgress } from "./primitives";

const N = extras.length;
const LEDS = 15;
const SHORT = ["CSC", "PEER", "REC", "FSHN", "DEST"];
// Button positions on the wheel face (% of wheel box)
const BTN_POS = [
  { left: "27%", top: "34%" },
  { left: "27%", top: "56%" },
  { left: "73%", top: "34%" },
  { left: "73%", top: "56%" },
  { left: "50%", top: "80%" },
];

export default function Cockpit() {
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);
  const [sel, setSel] = useState(0);
  const [scrollIdx, setScrollIdx] = useState(0);
  const [revs, setRevs] = useState(0);

  const frameScale = useTransform(p, [0, 0.12], [1.7, 1]);
  const frameOpacity = useTransform(p, [0, 0.08], [0, 1]);
  const steer = useTransform(p, (v) => Math.sin(v * Math.PI * 2 * N * 0.5) * 7);
  const roadShift = useTransform(p, [0, 1], ["0%", "-300%"]);

  useMotionValueEvent(p, "change", (v) => {
    const t = Math.min(0.999, Math.max(0, (v - 0.1) / 0.86));
    const i = Math.floor(t * N);
    if (i !== scrollIdx) {
      setScrollIdx(i);
      setSel(i);
    }
    setRevs(Math.round(((t * N) % 1) * LEDS));
  });

  const e = extras[sel];

  return (
    <section ref={ref} className="cockpit" id="onboard" style={{ height: `${N * 70 + 120}vh` }} aria-labelledby="onboard-title">
      <div className="sticky-stage cockpit-stage">
        {/* view out of the car */}
        <div className="cockpit-sky" aria-hidden />
        <div className="cockpit-road" aria-hidden>
          <motion.div className="cockpit-road-lines" style={{ y: roadShift }} />
        </div>

        <div className="cockpit-heading">
          <p className="eyebrow">Lap 5 · Onboard</p>
          <h2 id="onboard-title" className="section-title" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
            Off the <em>track</em>
          </h2>
        </div>

        {/* heads-up display */}
        <div className="hud-panel-wrap">
          <AnimatePresence mode="wait">
            <motion.article
              key={e.id}
              className="hud-panel"
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <div className="hud-panel-head">
                <Logo src={e.logo} name={e.org} size={46} />
                <div>
                  <p className="hud-org">{e.org}</p>
                  <h3>{e.role}</h3>
                </div>
              </div>
              <div className="sector-meta mono">
                <span>{e.when}</span>
                {e.where && <span>{e.where}</span>}
                {e.current && <span className="live">● Live</span>}
              </div>
              {e.points.length > 0 && (
                <ul>
                  {e.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </motion.article>
          </AnimatePresence>
        </div>

        {/* cockpit frame: halo + monocoque sides */}
        <motion.svg className="cockpit-frame" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMax slice" style={{ scale: frameScale, opacity: frameOpacity }} aria-hidden>
          <defs>
            <linearGradient id="cfSide" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#020204" />
              <stop offset="0.7" stopColor="#0d0d16" />
              <stop offset="1" stopColor="#2a2240" />
            </linearGradient>
            <linearGradient id="cfHalo" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#3a3a48" />
              <stop offset="0.4" stopColor="#0a0a10" />
              <stop offset="1" stopColor="#000" />
            </linearGradient>
          </defs>
          {/* halo arch + centre pillar */}
          <path d="M120 900 C160 420 420 150 800 140 C1180 150 1440 420 1480 900 L1400 900 C1360 470 1140 230 800 222 C460 230 240 470 200 900 Z" fill="url(#cfHalo)" />
          <rect x="786" y="140" width="28" height="210" rx="10" fill="#08080c" />
          {/* monocoque sides */}
          <path d="M0 520 C120 560 240 640 330 900 L0 900 Z" fill="url(#cfSide)" />
          <path d="M1600 520 C1480 560 1360 640 1270 900 L1600 900 Z" fill="url(#cfSide)" transform="" />
          <path d="M0 520 C120 560 240 640 330 900" fill="none" stroke="#3b6fe0" strokeWidth="3" opacity="0.6" />
          <path d="M1600 520 C1480 560 1360 640 1270 900" fill="none" stroke="#3b6fe0" strokeWidth="3" opacity="0.6" />
        </motion.svg>

        {/* steering wheel */}
        <motion.div className="wheel-rig" style={{ rotate: steer }}>
          <svg viewBox="0 0 760 420" className="wheel-svg" aria-hidden>
            <defs>
              <linearGradient id="wheelBody" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1c1c26" />
                <stop offset="1" stopColor="#07070b" />
              </linearGradient>
              <linearGradient id="grip" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0" stopColor="#050507" />
                <stop offset="0.5" stopColor="#1a1a24" />
                <stop offset="1" stopColor="#050507" />
              </linearGradient>
            </defs>
            {/* grips */}
            <path d="M40 120 Q20 220 60 380 L150 400 Q120 250 150 110 Z" fill="url(#grip)" />
            <path d="M720 120 Q740 220 700 380 L610 400 Q640 250 610 110 Z" fill="url(#grip)" />
            {/* body */}
            <path d="M110 70 Q380 30 650 70 L660 330 Q560 410 380 410 Q200 410 100 330 Z" fill="url(#wheelBody)" stroke="#2c2c3a" strokeWidth="2" />
            {/* rev LEDs */}
            {Array.from({ length: LEDS }, (_, i) => {
              const on = i < revs;
              const col = i < 5 ? "#38bdf8" : i < 10 ? "#3b6fe0" : "#8b5cf6";
              return <circle key={i} cx={198 + i * 26} cy={78} r={8} fill={on ? col : "#15151f"} style={on ? { filter: `drop-shadow(0 0 6px ${col})` } : undefined} />;
            })}
            {/* centre screen */}
            <rect x="270" y="110" width="220" height="150" rx="12" fill="#03040a" stroke="#3b6fe0" strokeWidth="2" />
            <text x="380" y="200" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="900" fontSize="78" fill="#e8f0ff">
              {sel + 1}
            </text>
            <text x="380" y="240" textAnchor="middle" fontFamily="var(--font-mono), monospace" fontSize="15" fill="#9cc0ff" letterSpacing="3">
              {SHORT[sel] ?? ""} · {sel + 1}/{N}
            </text>
            <text x="290" y="132" fontFamily="var(--font-mono), monospace" fontSize="12" fill="#5b6b8f">
              GEAR
            </text>
            {/* rotary dials */}
            <circle cx="300" cy="320" r="22" fill="#111119" stroke="#3a3a4a" strokeWidth="3" />
            <circle cx="460" cy="320" r="22" fill="#111119" stroke="#3a3a4a" strokeWidth="3" />
            <line x1="300" y1="320" x2="300" y2="302" stroke="#9cc0ff" strokeWidth="3" />
            <line x1="460" y1="320" x2="474" y2="306" stroke="#9cc0ff" strokeWidth="3" />
          </svg>
          {extras.map((x, i) => (
            <button
              key={x.id}
              className="wheel-btn"
              style={BTN_POS[i]}
              aria-pressed={i === sel}
              aria-label={`${x.role}, ${x.org}`}
              onClick={() => setSel(i)}
            >
              {SHORT[i] ?? i + 1}
            </button>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
