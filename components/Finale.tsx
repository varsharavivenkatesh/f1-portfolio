"use client";

import { motion, useMotionValueEvent, useTransform } from "motion/react";
import { useMemo, useRef, useState } from "react";
import { useSectionProgress } from "./primitives";
import Car from "./Car";
import { Magnetic } from "./primitives";
import { driver, links } from "@/lib/content";

const COLS = 24;

const Icon = {
  github: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.25-1.28-5.25-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.7 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  ),
  linkedin: (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.5h4v11H3v-11Zm6.5 0h3.8v1.6h.06c.53-1 1.83-2.06 3.77-2.06 4.03 0 4.77 2.65 4.77 6.1v5.36h-4v-4.75c0-1.13-.02-2.59-1.58-2.59-1.58 0-1.82 1.23-1.82 2.5v4.84h-4v-11Z" />
    </svg>
  ),
  resume: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5Z" />
      <path d="M14 3v5h5M9 13h6M9 17h6" />
    </svg>
  ),
};

export default function Finale() {
  const ref = useRef<HTMLElement>(null);
  const [burst, setBurst] = useState(false);
  const p = useSectionProgress(ref);

  const carX = useTransform(p, [0.04, 0.42], ["-90vw", "90vw"]);
  const titleOpacity = useTransform(p, [0.25, 0.4], [0, 1]);
  const titleScale = useTransform(p, [0.25, 0.4], [1.3, 1]);
  const podiumY = useTransform(p, [0.45, 0.72], ["100%", "0%"]);
  const radioOpacity = useTransform(p, [0.62, 0.78], [0, 1]);
  const radioY = useTransform(p, [0.62, 0.78], [20, 0]);
  const lineOpacity = useTransform(p, [0.4, 0.55], [0.85, 0.2]);

  useMotionValueEvent(p, "change", (v) => {
    if (v > 0.6 && !burst) setBurst(true);
  });

  const confetti = useMemo(
    () =>
      Array.from({ length: 60 }, (_, i) => ({
        left: `${(i * 37) % 100}%`,
        delay: `${((i * 7) % 20) / 20}s`,
        color: ["#3b6fe0", "#9cc0ff", "#60a5fa", "#f4f4f5", "#1e3a8a"][i % 5],
        rot: `${(i * 47) % 360}deg`,
      })),
    []
  );

  return (
    <section ref={ref} className="finale" id="finish" aria-labelledby="finish-title">
      <div className="sticky-stage finale-stage">
        <div className="checker" style={{ ["--cols" as string]: COLS }} aria-hidden>
          {Array.from({ length: COLS * 16 }, (_, i) => (
            <i key={i} style={{ ["--d" as string]: (i % COLS) + Math.floor(i / COLS) }} className={(Math.floor(i / COLS) + i) % 2 ? "" : "w"} />
          ))}
        </div>
        <motion.div className="finish-line" style={{ opacity: lineOpacity }} aria-hidden />

        <motion.h2
          id="finish-title"
          className="display finale-title"
          style={{ opacity: titleOpacity, scale: titleScale }}
        >
          Chequered <span style={{ color: "transparent", WebkitTextStroke: "2px var(--ice)" }}>flag</span>
        </motion.h2>

        <motion.div className="finale-car" style={{ x: carX }} aria-hidden>
          <Car number={driver.number} />
        </motion.div>

        <motion.div className="radio" style={{ opacity: radioOpacity, y: radioY }}>
          <div className="radio-box">
            <span className="eyebrow">Team radio · Box, box</span>
            <a href={links.email}>varsharaviven@gmail.com</a>
          </div>
        </motion.div>

        <motion.nav className="podium" style={{ y: podiumY }} aria-label="Find me elsewhere">
          <Magnetic>
            <a className="step p2" href={links.linkedin} target="_blank" rel="noreferrer">
              <span className="pos">P2</span>
              {Icon.linkedin}
              <span className="label">LinkedIn</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a className="step p1" href={links.resume} target="_blank" rel="noreferrer">
              <span className="pos">P1</span>
              {Icon.resume}
              <span className="label">Resume</span>
            </a>
          </Magnetic>
          <Magnetic>
            <a className="step p3" href={links.github} target="_blank" rel="noreferrer">
              <span className="pos">P3</span>
              {Icon.github}
              <span className="label">GitHub</span>
            </a>
          </Magnetic>
        </motion.nav>

        {burst && (
          <div className="confetti" aria-hidden>
            {confetti.map((c, i) => (
              <i key={i} style={{ left: c.left, animationDelay: c.delay, background: c.color, rotate: c.rot }} />
            ))}
          </div>
        )}

        <p className="footer-note">Designed &amp; engineered by {driver.first} · #07</p>
      </div>
    </section>
  );
}
