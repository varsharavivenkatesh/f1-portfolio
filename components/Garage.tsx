"use client";

import { motion, useTransform, type MotionValue } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { useSectionProgress } from "./primitives";
import { projects, type Project } from "@/lib/content";
import Shot from "./Shot";

const N = projects.length;

function Bay({ project, i, p }: { project: Project; i: number; p: MotionValue<number> }) {
  // Each door lifts just before its bay reaches the middle of the screen.
  const start = Math.max(0.02, 0.06 + (i / N) * 0.88 - 0.06);
  const doorY = useTransform(p, [start, start + 0.09], ["0%", "-101%"]);
  const contentOpacity = useTransform(p, [start + 0.03, start + 0.1], [0.2, 1]);

  return (
    <article className="bay" aria-label={`Bay ${project.bay}: ${project.name}`}>
      <div className="bay-lights" aria-hidden />
      <span className="bay-floor-num" aria-hidden>
        {project.bay}
      </span>
      <motion.div className="bay-content" style={{ opacity: contentOpacity }}>
        <Shot src={project.image} name={project.name} bay={project.bay} />
        {project.featured && <span className="pole">POLE POSITION</span>}
        <p className="eyebrow" style={{ margin: 0 }}>
          Bay {project.bay}
          {project.when ? ` · ${project.when}` : ""}
        </p>
        <h3>{project.name}</h3>
        <p className="tagline">{project.tagline}</p>
        <p>{project.description}</p>
        <ul className="chips" style={{ listStyle: "none", padding: 0 }}>
          {project.stack.map((s) => (
            <li className="chip" key={s}>
              {s}
            </li>
          ))}
        </ul>
        {project.href && (
          <a className="btn-race small ghost" href={project.href} target="_blank" rel="noreferrer">
            <span>Open the garage →</span>
          </a>
        )}
      </motion.div>
      <motion.div className="door" style={{ y: doorY }} aria-hidden>
        <div className="door-label">
          <span className="eyebrow">VR07 Racing</span>
          <b>BAY {project.bay}</b>
        </div>
        <span className="door-handle" />
      </motion.div>
    </article>
  );
}

export default function Garage() {
  const ref = useRef<HTMLElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const p = useSectionProgress(ref);
  const x = useTransform(p, [0.06, 0.94], [0, -dist]);

  useEffect(() => {
    const measure = () => {
      if (rowRef.current) setDist(Math.max(0, rowRef.current.scrollWidth - window.innerWidth));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section ref={ref} className="garage" id="projects" style={{ height: `${N * 60 + 100}vh` }} aria-labelledby="projects-title">
      <div className="sticky-stage garage-stage">
        <div className="garage-heading">
          <p className="eyebrow">Lap 6 · Pit lane</p>
          <h2 id="projects-title" className="section-title" style={{ fontSize: "clamp(34px, 5vw, 64px)" }}>
            The <em>garage</em>
          </h2>
        </div>
        <motion.div ref={rowRef} className="garage-row" style={{ x }}>
          {projects.map((pr, i) => (
            <Bay key={pr.name} project={pr} i={i} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
