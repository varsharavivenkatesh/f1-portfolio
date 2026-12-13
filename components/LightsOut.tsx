"use client";

import { AnimatePresence, motion } from "motion/react";
import { useLenis } from "lenis/react";
import { useEffect, useState } from "react";

export default function LightsOut({ onStart }: { onStart: () => void }) {
  const [lit, setLit] = useState(0);
  const [done, setDone] = useState(false);
  const [out, setOut] = useState(false);
  const lenis = useLenis();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setDone(true);
      onStart();
      return;
    }
    const timers: number[] = [];
    for (let i = 1; i <= 5; i++) timers.push(window.setTimeout(() => setLit(i), 350 + i * 420));
    timers.push(window.setTimeout(() => setOut(true), 350 + 5 * 420 + 650));
    timers.push(window.setTimeout(() => finish(), 350 + 5 * 420 + 1250));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (!done) {
      lenis?.stop();
      document.documentElement.style.overflow = "hidden";
    } else {
      lenis?.start();
      document.documentElement.style.overflow = "";
    }
  }, [done, lenis]);

  function finish() {
    setOut(true);
    setDone(true);
    onStart();
  }

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="lights"
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          role="dialog"
          aria-label="Race start sequence"
        >
          <div>
            <div className="lights-gantry" aria-hidden>
              {[0, 1, 2, 3, 4].map((i) => (
                <div className="light-pod" key={i}>
                  <span className="light" />
                  <span className={`light ${!out && lit > i ? "on" : ""}`} />
                </div>
              ))}
            </div>
            <div className="lights-caption">
              <p className="eyebrow" aria-live="polite">
                {out ? "Lights out and away we go" : "Formation lap complete"}
              </p>
              <button className="lights-skip" onClick={finish}>
                Skip intro
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
