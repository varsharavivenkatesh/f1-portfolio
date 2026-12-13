"use client";

import { AnimatePresence, motion, useMotionValueEvent, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSectionProgress } from "./primitives";
import { sectors } from "@/lib/content";
import Logo from "./Logo";

// Original circuit layout.
const TRACK_D =
  "M150 470 C70 400 70 230 170 170 C260 115 380 120 440 200 C490 265 540 330 630 300 C720 270 720 120 830 110 C930 100 960 230 920 330 C880 430 760 520 620 520 C500 520 420 470 330 500 C250 528 200 520 150 470 Z";
const STOPS = [0.07, 0.22, 0.38, 0.54, 0.7, 0.88];

type Pt = { x: number; y: number };

export default function Track() {
  const ref = useRef<HTMLElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const carRef = useRef<SVGGElement>(null);
  const [pts, setPts] = useState<Pt[]>([]);
  const [reached, setReached] = useState(0);
  const [selected, setSelected] = useState(0);
  const p = useSectionProgress(ref);
  const lap = useTransform(p, [0.06, 0.92], [0, 1], { clamp: true });

  function placeCar(t: number) {
    const path = pathRef.current;
    const car = carRef.current;
    if (!path || !car) return;
    const L = path.getTotalLength();
    const a = path.getPointAtLength(Math.max(0, t * L));
    const b = path.getPointAtLength(Math.min(L, t * L + 2));
    const ang = (Math.atan2(b.y - a.y, b.x - a.x) * 180) / Math.PI;
    car.setAttribute("transform", `translate(${a.x} ${a.y}) rotate(${ang})`);
  }

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const L = path.getTotalLength();
    setPts(STOPS.map((s) => {
      const q = path.getPointAtLength(s * L);
      return { x: q.x, y: q.y };
    }));
    placeCar(lap.get());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useMotionValueEvent(lap, "change", (t) => {
    placeCar(t);
    const r = STOPS.filter((s) => t >= s - 0.005).length;
    if (r !== reached) {
      setReached(r);
      if (r > 0) setSelected(r - 1);
    }
  });

  const s = sectors[selected];

  return (
    <section ref={ref} className="track" id="career" aria-labelledby="career-title">
      <div className="sticky-stage track-stage">
        <div className="track-heading">
          <p className="eyebrow">Lap 4 · Career circuit</p>
          <h2 id="career-title" className="section-title" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
            The <em>circuit</em>
          </h2>
        </div>

        <svg className="track-svg" viewBox="40 60 960 520" role="group" aria-label="Career track. Each sector is a role.">
          {/* run-off + kerbs */}
          <path d={TRACK_D} fill="none" stroke="#14141d" strokeWidth="46" strokeLinejoin="round" />
          <path d={TRACK_D} fill="none" stroke="#2a2a38" strokeWidth="38" strokeLinejoin="round" />
          <path d={TRACK_D} fill="none" stroke="#f4f4f5" strokeWidth="40" strokeDasharray="10 10" opacity="0.18" />
          <path d={TRACK_D} fill="none" stroke="#1b1b26" strokeWidth="32" strokeLinejoin="round" />
          <path d={TRACK_D} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1.5" strokeDasharray="14 14" />
          {/* racing line drawn by scroll */}
          <motion.path
            ref={pathRef}
            d={TRACK_D}
            fill="none"
            stroke="url(#raceLine)"
            strokeWidth="6"
            strokeLinecap="round"
            style={{ pathLength: lap }}
          />
          <defs>
            <linearGradient id="raceLine" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#60a5fa" />
              <stop offset="0.5" stopColor="#3b6fe0" />
              <stop offset="1" stopColor="#9cc0ff" />
            </linearGradient>
          </defs>

          {/* start/finish */}
          <g transform="translate(150 470) rotate(-50)">
            <rect x="-22" y="-5" width="44" height="10" fill="#fff" />
            {Array.from({ length: 11 }, (_, i) => (
              <rect key={i} x={-22 + i * 4} y={i % 2 ? -5 : 0} width="4" height="5" fill="#0a0a0f" />
            ))}
          </g>

          {/* sector markers */}
          {pts.map((pt, i) => {
            const sec = sectors[i];
            const on = i < reached;
            const active = i === selected;
            const next = sec.status === "next";
            return (
              <g
                key={sec.id}
                className="track-marker"
                transform={`translate(${pt.x} ${pt.y})`}
                role="button"
                tabIndex={0}
                aria-label={`${sec.sector}: ${sec.company}, ${sec.role}, ${sec.when}`}
                aria-pressed={active}
                onClick={() => setSelected(i)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelected(i);
                  }
                }}
              >
                <circle className="hit" r="34" />
                {active && (
                  <circle r="30" fill="none" stroke={next ? "#60a5fa" : "#3b6fe0"} strokeWidth="2" opacity="0.6">
                    <animate attributeName="r" values="22;34;22" dur="1.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.7;0;0.7" dur="1.8s" repeatCount="indefinite" />
                  </circle>
                )}
                <circle
                  className="ring"
                  r="20"
                  fill={active ? (next ? "#1e3a8a" : "#1d4ed8") : on ? "#0f1b3d" : "#0d0d14"}
                  stroke={next ? "#60a5fa" : on ? "#9cc0ff" : "#3a3a4a"}
                  strokeWidth="2.5"
                  strokeDasharray={next && !on ? "4 4" : undefined}
                />
                <text
                  textAnchor="middle"
                  dy="5"
                  fontFamily="var(--font-mono), monospace"
                  fontSize={next ? 10 : 13}
                  fontWeight="600"
                  fill={on || active ? "#fff" : "#7a7a90"}
                >
                  {sec.sector}
                </text>
              </g>
            );
          })}

          {/* car */}
          <g ref={carRef} aria-hidden>
            <g transform="translate(-18 -10)">
              <rect x="2" y="0" width="9" height="5" rx="1.5" fill="#0a0a0f" />
              <rect x="2" y="15" width="9" height="5" rx="1.5" fill="#0a0a0f" />
              <rect x="24" y="1" width="8" height="4" rx="1.5" fill="#0a0a0f" />
              <rect x="24" y="15" width="8" height="4" rx="1.5" fill="#0a0a0f" />
              <path d="M0 6 L28 7 L38 9 L38 11 L28 13 L0 14 Z" fill="#3b6fe0" />
              <rect x="35" y="2" width="3" height="16" fill="#60a5fa" />
              <rect x="-2" y="3" width="4" height="14" fill="#9cc0ff" />
              <circle cx="20" cy="10" r="2.5" fill="#05050a" />
            </g>
          </g>
        </svg>

        <div>
          <AnimatePresence mode="wait">
            <motion.article
              key={s.id}
              className="sector-panel"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-live="polite"
            >
              <div className="sector-head">
                <Logo src={s.logo} name={s.company} size={52} />
                <div>
                  <span className={`sector-tag ${s.status === "next" ? "next" : ""}`}>
                    {s.status === "next" ? "NEXT SEASON" : `SECTOR ${s.sector.slice(1)}`} · {s.status === "next" ? "INCOMING" : "COMPLETED"}
                  </span>
                  <h3>{s.company}</h3>
                </div>
              </div>
              <div className="role">{s.role}</div>
              <div className="sector-meta mono">
                <span>{s.when}</span>
                {s.type && <span>{s.type}</span>}
                {s.where && <span>{s.where}</span>}
              </div>
              <ul>
                {s.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </motion.article>
          </AnimatePresence>
          <div className="sector-tabs" role="group" aria-label="Jump to sector">
            {sectors.map((sec, i) => (
              <button key={sec.id} aria-pressed={i === selected} onClick={() => setSelected(i)} title={sec.company}>
                {sec.sector}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
