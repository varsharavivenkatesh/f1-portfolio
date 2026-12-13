"use client";

// Small motion primitives in the spirit of Motion Primitives (TextEffect, Tilt, Magnetic),
// written against the `motion` package so there is no extra dependency.

import { motion, useMotionValue, useScroll, useSpring, useTransform, useReducedMotion } from "motion/react";
import { useRef, type ReactNode, type PointerEvent } from "react";

/** Per-character rise-in, triggered when `trigger` becomes true (or on view). */
export function TextEffect({
  text,
  className,
  delay = 0,
  trigger,
  as = "span",
}: {
  text: string;
  className?: string;
  delay?: number;
  trigger?: boolean;
  as?: "span" | "h1" | "h2" | "div";
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];
  const animateProps =
    trigger === undefined
      ? { whileInView: "show" as const, viewport: { once: true, amount: 0.6 } }
      : { animate: trigger ? "show" : "hidden" };
  return (
    <Tag
      className={className}
      aria-label={text}
      initial={reduce ? "show" : "hidden"}
      {...animateProps}
      variants={{ show: { transition: { staggerChildren: 0.035, delayChildren: delay } } }}
    >
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          aria-hidden
          style={{ display: "inline-block", whiteSpace: "pre" }}
          variants={{
            hidden: { y: "0.6em", opacity: 0, filter: "blur(6px)" },
            show: { y: 0, opacity: 1, filter: "blur(0px)", transition: { type: "spring", stiffness: 300, damping: 24 } },
          }}
        >
          {ch}
        </motion.span>
      ))}
    </Tag>
  );
}

/** Pointer-driven 3D tilt with spring smoothing. */
export function Tilt({ children, max = 14, className }: { children: ReactNode; max?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  const sx = useSpring(x, { stiffness: 220, damping: 22 });
  const sy = useSpring(y, { stiffness: 220, damping: 22 });
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const shineX = useTransform(sx, [0, 1], ["-30%", "30%"]);

  function onMove(e: PointerEvent<HTMLDivElement>) {
    if (reduce || e.pointerType === "touch") return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width);
    y.set((e.clientY - r.top) / r.height);
  }
  function onLeave() {
    x.set(0.5);
    y.set(0.5);
  }

  return (
    <motion.div
      className={className}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d", width: "100%", height: "100%" }}
    >
      {children}
      <motion.div className="card-shine" style={{ x: shineX, borderRadius: 22 }} aria-hidden />
    </motion.div>
  );
}

/** Element that leans toward the pointer. */
export function Magnetic({ children, strength = 0.3 }: { children: ReactNode; strength?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useSpring(0, { stiffness: 200, damping: 15 });
  const y = useSpring(0, { stiffness: 200, damping: 15 });
  return (
    <motion.div
      ref={ref}
      style={{ x, y, display: "inline-block" }}
      onPointerMove={(e) => {
        if (e.pointerType === "touch" || !ref.current) return;
        const r = ref.current.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onPointerLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

/**
 * Scroll progress (0→1) through a tall section whose stage is sticky.
 * Passed through a function transform so every derived value runs on the main thread
 * in lockstep with Lenis (keeps opacity/clip-path mappings exact).
 */
export function useSectionProgress(ref: React.RefObject<HTMLElement | null>) {
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return useTransform(scrollYProgress, (v) => v);
}
