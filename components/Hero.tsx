"use client";

import { motion, useTransform } from "motion/react";
import { useMemo, useRef } from "react";
import { useSectionProgress } from "./primitives";
import Car from "./Car";
import { TextEffect } from "./primitives";
import { driver } from "@/lib/content";

export default function Hero({ started }: { started: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);

  const carX = useTransform(p, [0, 0.15, 0.85], ["0vw", "0vw", "105vw"]);
  const carScale = useTransform(p, [0, 0.85], [1, 1.35]);
  const nameY = useTransform(p, [0, 1], ["0vh", "-18vh"]);
  const nameOpacity = useTransform(p, [0.45, 0.8], [1, 0]);
  const lastX = useTransform(p, [0, 1], ["0vw", "-12vw"]);
  const firstX = useTransform(p, [0, 1], ["0vw", "10vw"]);
  const metaOpacity = useTransform(p, [0, 0.18], [1, 0]);
  const linesOpacity = useTransform(p, [0, 0.2, 0.8], [0.25, 0.9, 0.9]);

  const lines = useMemo(
    () =>
      Array.from({ length: 18 }, (_, i) => ({
        top: `${8 + ((i * 53) % 84)}%`,
        width: `${80 + ((i * 37) % 220)}px`,
        delay: `${-((i * 0.17) % 0.9)}s`,
        dur: `${0.6 + ((i * 13) % 7) / 10}s`,
      })),
    []
  );

  return (
    <section ref={ref} className="hero" id="start" aria-label="Intro">
      <div className="sticky-stage hero-stage">
        <div className="hero-grid" aria-hidden />
        <motion.div className="speedlines" style={{ opacity: linesOpacity }} aria-hidden>
          {lines.map((l, i) => (
            <span
              key={i}
              className="speedline"
              style={{ top: l.top, width: l.width, animationDelay: l.delay, animationDuration: l.dur }}
            />
          ))}
        </motion.div>

        <motion.div className="hero-name" style={{ y: nameY, opacity: nameOpacity }}>
          <motion.div style={{ x: firstX }}>
            <TextEffect as="h1" text={driver.first} className="display first" trigger={started} delay={0.35} />
          </motion.div>
          <motion.div style={{ x: lastX }}>
            <TextEffect text={driver.last} className="display last" trigger={started} delay={0.55} />
          </motion.div>
        </motion.div>

        <div className="hero-road" aria-hidden />

        <motion.div
          className="hero-car"
          initial={{ x: "-130vw" }}
          animate={started ? { x: "0vw" } : { x: "-130vw" }}
          transition={{ type: "spring", stiffness: 60, damping: 16, mass: 1.1 }}
        >
          <motion.div style={{ x: carX, scale: carScale }}>
            <Car number={driver.number} />
          </motion.div>
        </motion.div>

        <motion.div className="hero-meta" style={{ opacity: metaOpacity }}>
          <div>
            <p className="eyebrow">#{driver.number} · Driver · {driver.team}</p>
            <ul>
              {driver.disciplines.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
          <div className="scroll-cue">
            <i aria-hidden />
            SCROLL TO PUSH
          </div>
        </motion.div>
      </div>
    </section>
  );
}
