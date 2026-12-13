"use client";

import { motion, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { useSectionProgress } from "./primitives";
import { Tilt } from "./primitives";
import Helmet from "./Helmet";
import { driver } from "@/lib/content";

export default function DriverCard() {
  const ref = useRef<HTMLElement>(null);
  const [flipped, setFlipped] = useState(false);
  const p = useSectionProgress(ref);

  // Entrance
  const y = useTransform(p, [0, 0.22], ["70vh", "0vh"]);
  const rotateY = useTransform(p, [0, 0.22], [75, 0]);
  const rotateX = useTransform(p, [0, 0.22], [25, 0]);
  const enter = useTransform(p, [0, 0.12], [0, 1]);
  // Card folds away...
  const cardScale = useTransform(p, [0.6, 0.74], [1, 0.62]);
  const cardOpacity = useTransform(p, [0.62, 0.74], [1, 0]);
  const cardBlur = useTransform(p, [0.62, 0.74], ["blur(0px)", "blur(8px)"]);
  // ...and the helmet comes out of it, spins, then heads for the next section.
  const helmetOpacity = useTransform(p, [0.62, 0.7, 0.92, 1], [0, 1, 1, 0]);
  const helmetScale = useTransform(p, [0.62, 0.8, 0.9, 1], [0.4, 1.15, 1.15, 0.7]);
  const helmetSpin = useTransform(p, [0.62, 0.84], [-200, 0]);
  const helmetY = useTransform(p, [0.62, 0.8, 0.9, 1], ["6vh", "0vh", "0vh", "40vh"]);
  const radioOpacity = useTransform(p, [0.78, 0.84, 0.92, 0.97], [0, 1, 1, 0]);
  const headingOpacity = useTransform(p, [0.1, 0.22, 0.6, 0.68], [0, 1, 1, 0]);
  const hintOpacity = useTransform(p, [0.2, 0.28, 0.56, 0.62], [0, 1, 1, 0]);

  return (
    <section ref={ref} className="driver" id="driver" aria-labelledby="driver-title">
      <div className="sticky-stage driver-stage">
        <motion.div className="driver-heading" style={{ opacity: headingOpacity }}>
          <p className="eyebrow">Lap 2 · Driver profile</p>
          <h2 id="driver-title" className="section-title" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
            Meet the <em>driver</em>
          </h2>
        </motion.div>

        <motion.div className="card-shell" style={{ y, rotateY, rotateX, opacity: enter }}>
          <motion.div style={{ position: "absolute", inset: 0, scale: cardScale, opacity: cardOpacity, filter: cardBlur }}>
            <Tilt>
              <div
                className={`card-flip ${flipped ? "flipped" : ""}`}
                role="button"
                tabIndex={0}
                aria-pressed={flipped}
                aria-label={flipped ? "Show front of driver card" : "Flip driver card to see more"}
                onClick={() => setFlipped((f) => !f)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setFlipped((f) => !f);
                  }
                }}
              >
                {/* FRONT */}
                <div className="card-face front">
                  <div className="card-top">
                    <span className="card-num">{driver.number}</span>
                    <span className="card-flag">
                      {driver.code}
                      <br />
                      ISU · CS HONORS
                    </span>
                  </div>
                  <div className="card-helmet">
                    <Helmet />
                  </div>
                  <div className="card-name">
                    <span className="f">{driver.first}</span>
                    <span className="l">{driver.last}</span>
                  </div>
                  <div className="card-stats">
                    {driver.stats.map((s) => (
                      <div key={s.label}>
                        <b>{s.value}</b>
                        <small>{s.unit}</small>
                      </div>
                    ))}
                  </div>
                </div>
                {/* BACK */}
                <div className="card-face back">
                  <p className="eyebrow">Driver bio</p>
                  <p style={{ lineHeight: 1.55, margin: "10px 0 0", fontSize: 15 }}>{driver.bio}</p>
                  <ul className="back-list">
                    <li>
                      <span>Team</span>
                      <span>{driver.team}</span>
                    </li>
                    <li>
                      <span>Program</span>
                      <span>{driver.program}</span>
                    </li>
                    <li>
                      <span>Minor</span>
                      <span>Artificial Intelligence</span>
                    </li>
                    <li>
                      <span>Honours</span>
                      <span>{driver.honours[0]}</span>
                    </li>
                    <li>
                      <span>Specialty</span>
                      <span>{driver.disciplines.join(" · ")}</span>
                    </li>
                  </ul>
                </div>
              </div>
            </Tilt>
          </motion.div>

        </motion.div>

        <motion.div className="helmet-stage" style={{ opacity: helmetOpacity, y: helmetY }} aria-hidden>
          <motion.div style={{ scale: helmetScale, rotateY: helmetSpin }}>
            <Helmet width="100%" glint />
          </motion.div>
        </motion.div>
        <motion.p className="helmet-radio eyebrow" style={{ opacity: radioOpacity }} aria-hidden>
          Helmet on · next up, tyre strategy
        </motion.p>

        <motion.p className="card-hint" style={{ opacity: hintOpacity, position: "absolute", bottom: "6vh" }}>
          HOVER TO TILT · TAP TO FLIP
        </motion.p>
      </div>
    </section>
  );
}
