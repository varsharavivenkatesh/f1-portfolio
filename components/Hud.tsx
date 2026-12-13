"use client";

import { motion, useScroll, useSpring } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";
import { links } from "@/lib/content";

const LAPS = [
  { id: "start", label: "START" },
  { id: "driver", label: "DRIVER" },
  { id: "skills", label: "TYRES" },
  { id: "career", label: "CIRCUIT" },
  { id: "onboard", label: "ONBOARD" },
  { id: "projects", label: "GARAGE" },
  { id: "finish", label: "FINISH" },
];

export default function Hud() {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });

  useEffect(() => {
    const onScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.5;
      let idx = 0;
      LAPS.forEach((l, i) => {
        const el = document.getElementById(l.id);
        if (el && el.offsetTop <= mid) idx = i;
      });
      setActive(idx);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function go(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    // Land a little into each section so its first animation has already started.
    const target = el.offsetTop + (id === "start" ? 0 : window.innerHeight * 0.7);
    if (lenis) lenis.scrollTo(target, { duration: 1.4 });
    else window.scrollTo({ top: target, behavior: "smooth" });
  }

  return (
    <>
      <div className="progress-rail" aria-hidden>
        <motion.div style={{ scaleX }} />
      </div>
      <header className="hud">
        <a
          className="hud-logo"
          href="#start"
          onClick={(e) => {
            e.preventDefault();
            go("start");
          }}
        >
          <span>07</span> VR
        </a>
        <nav className="hud-laps" aria-label="Sections">
          {LAPS.map((l, i) => (
            <button key={l.id} aria-current={i === active} onClick={() => go(l.id)}>
              {l.label}
            </button>
          ))}
        </nav>
        <span className="hud-lap-count" aria-hidden>
          LAP {active + 1}/{LAPS.length}
        </span>
        <a className="btn-race small" href={links.resume} target="_blank" rel="noreferrer">
          <span>Resume</span>
        </a>
      </header>
    </>
  );
}
