"use client";

import { useId } from "react";

// Original side-view race helmet in black + purple chrome with a blue visor.
export default function Helmet({ width = "70%", glint = false }: { width?: string | number; glint?: boolean }) {
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${u}`;
  const SHELL = "M20 120 Q14 40 100 22 Q190 10 205 90 L208 128 Q206 150 180 152 L60 152 Q24 150 20 120 Z";
  return (
    <svg viewBox="0 0 220 170" width={width} aria-hidden style={{ overflow: "visible" }}>
      <defs>
        <linearGradient id={id("shell")} x1="0" y1="0" x2="0.3" y2="1">
          <stop offset="0" stopColor="#f2eeff" />
          <stop offset="0.12" stopColor="#7c5ce0" />
          <stop offset="0.3" stopColor="#14121f" />
          <stop offset="0.55" stopColor="#050507" />
          <stop offset="0.72" stopColor="#3a2a6a" />
          <stop offset="0.82" stopColor="#cfc4ff" />
          <stop offset="1" stopColor="#0b0b12" />
        </linearGradient>
        <linearGradient id={id("visor")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#0a1a3f" />
          <stop offset="0.5" stopColor="#1d3f8f" />
          <stop offset="0.75" stopColor="#9cc0ff" />
          <stop offset="1" stopColor="#0a1a3f" />
        </linearGradient>
        <linearGradient id={id("glint")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <clipPath id={id("clip")}>
          <path d={SHELL} />
        </clipPath>
      </defs>
      <ellipse cx="112" cy="160" rx="90" ry="8" fill="#000" opacity="0.45" />
      <path d={SHELL} fill={`url(#${id("shell")})`} />
      <path d={SHELL} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
      {/* visor */}
      <path d="M96 70 Q150 58 204 78 L206 112 Q150 104 100 110 Q86 92 96 70 Z" fill={`url(#${id("visor")})`} />
      <path d="M104 76 Q150 66 196 82" stroke="#cfe0ff" strokeWidth="2.5" fill="none" opacity="0.8" />
      {/* chin + number panel */}
      <path d="M28 104 Q70 92 92 118 L92 150 L60 150 Q30 146 28 104 Z" fill="#0b0b12" opacity="0.85" />
      <text x="56" y="136" fontFamily="var(--font-display), sans-serif" fontWeight="900" fontStyle="italic" fontSize="26" fill="#f4f4f5">
        07
      </text>
      <path d="M40 60 Q90 34 150 34" stroke="#3b6fe0" strokeWidth="5" fill="none" strokeLinecap="round" />
      {glint && (
        <g clipPath={`url(#${id("clip")})`}>
          <rect x="-80" y="0" width="50" height="170" fill={`url(#${id("glint")})`} transform="skewX(-18)">
            <animate attributeName="x" values="-90;260;260" keyTimes="0;0.5;1" dur="2.8s" repeatCount="indefinite" />
          </rect>
        </g>
      )}
    </svg>
  );
}
