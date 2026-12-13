"use client";

import {
  motion,
  useMotionValueEvent,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, useState } from "react";
import { useSectionProgress } from "./primitives";
import TyreSvg from "./Tyre";
import { clamp01 } from "./primitives";
import { tyres, type Tyre } from "@/lib/content";

const N = tyres.length;
const DEG_PER_VW = 360 / (Math.PI * 30); // rolling without slipping, wheel ≈ 30vw across

function Chip({
  local,
  k,
  label,
  color,
}: {
  local: MotionValue<number>;
  k: number;
  label: string;
  color: string;
}) {
  const start = 0.3 + k * 0.025;
  const opacity = useTransform(local, [start, start + 0.08], [0, 1]);
  const y = useTransform(local, [start, start + 0.08], [14, 0]);
  return (
    <motion.li
      className="chip"
      style={{ opacity, y, ["--chip" as string]: color }}
    >
      {label}
    </motion.li>
  );
}

function Slide({
  p,
  tyre,
  i,
}: {
  p: MotionValue<number>;
  tyre: Tyre;
  i: number;
}) {
  const last = i === N - 1;
  const local = useTransform(p, (v) => clamp01((v - i / N) * N));
  const xVw = useTransform(local, (l) => {
    if (l < 0.3) return -38 + (l / 0.3) * 38;
    if (l < 0.78 || last) return 0;
    return ((l - 0.78) / 0.22) * 70;
  });
  const x = useTransform(xVw, (v) => `${v}vw`);
  const rotate = useTransform(xVw, (v) => v * DEG_PER_VW);
  const wheelOpacity = useTransform(local, (l) =>
    l <= 0.001 ? 0 : !last && l > 0.97 ? 0 : 1,
  );
  const panelOpacity = useTransform(
    local,
    last ? [0.28, 0.36] : [0.28, 0.36, 0.8, 0.88],
    last ? [0, 1] : [0, 1, 1, 0],
  );
  const panelY = useTransform(local, [0.28, 0.36], [30, 0]);

  return (
    <>
      <motion.div
        className="wheel"
        style={{ x, rotate, opacity: wheelOpacity }}
      >
        <TyreSvg
          id={`t${i}`}
          color={tyre.color}
          compound={tyre.compound}
          label={tyre.label}
        />
      </motion.div>
      <motion.div
        className="skill-panel"
        style={{ opacity: panelOpacity, y: panelY }}
        aria-hidden={false}
      >
        <p className="eyebrow" style={{ color: tyre.color }}>
          {tyre.compound} compound · {String(i + 1).padStart(2, "0")}/
          {String(N).padStart(2, "0")}
        </p>
        <h3>{tyre.label}</h3>
        <ul
          className="chips"
          style={{ listStyle: "none", padding: 0, margin: 0 }}
        >
          {tyre.skills.map((s, k) => (
            <Chip key={s} local={local} k={k} label={s} color={tyre.color} />
          ))}
        </ul>
      </motion.div>
    </>
  );
}

function RackTyre({
  p,
  tyre,
  i,
}: {
  p: MotionValue<number>;
  tyre: Tyre;
  i: number;
}) {
  const opacity = useTransform(p, (v) =>
    clamp01((v - i / N) * N) > 0.001 ? 0.15 : 1,
  );
  return (
    <motion.div
      className="rack-tyre"
      style={{ opacity, ["--stripe" as string]: tyre.color }}
    >
      {tyre.compound}
    </motion.div>
  );
}

export default function Tyres() {
  const ref = useRef<HTMLElement>(null);
  const p = useSectionProgress(ref);
  const [idx, setIdx] = useState(0);
  useMotionValueEvent(p, "change", (v) =>
    setIdx(Math.min(N - 1, Math.floor(v * N))),
  );

  return (
    <section
      ref={ref}
      className="tyres"
      id="skills"
      style={{ height: `${(N + 1) * 100}vh` }}
      aria-labelledby="skills-title"
    >
      <div className="sticky-stage tyres-stage">
        <div className="tyres-heading">
          <p className="eyebrow">Lap 3 · Tyre strategy</p>
          <h2
            id="skills-title"
            className="section-title"
            style={{ fontSize: "clamp(34px, 5vw, 64px)" }}
          >
            Skills <em>stack</em>
          </h2>
        </div>

        <div className="rack" aria-hidden>
          {tyres.map((t, i) => (
            <RackTyre key={t.label} p={p} tyre={t} i={i} />
          ))}
        </div>

        {tyres.map((t, i) => (
          <Slide key={t.label} p={p} tyre={t} i={i} />
        ))}
      </div>
    </section>
  );
}
