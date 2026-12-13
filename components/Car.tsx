"use client";

import { useId } from "react";

// Original top-down F1-style car: black + purple chrome livery with a moving specular glint. Nose points right.
const BODY =
  "M58 102 L150 92 Q190 62 260 60 L340 64 Q372 80 390 98 L560 108 L606 114 L606 126 L560 132 L390 142 Q372 160 340 176 L260 180 Q190 178 150 148 L58 138 Z";

export default function Car({ className = "", number = "07" }: { className?: string; number?: string }) {
  const u = useId().replace(/:/g, "");
  const id = (n: string) => `${n}-${u}`;
  return (
    <svg viewBox="0 0 640 240" className={className} role="img" aria-label={`Car number ${number}`}>
      <defs>
        {/* chrome: hard light/dark bands across the body width */}
        <linearGradient id={id("chrome")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050507" />
          <stop offset="0.16" stopColor="#2a1d4a" />
          <stop offset="0.27" stopColor="#d9cffc" />
          <stop offset="0.33" stopColor="#6b4fc4" />
          <stop offset="0.45" stopColor="#0b0b12" />
          <stop offset="0.55" stopColor="#0b0b12" />
          <stop offset="0.66" stopColor="#7c5ce0" />
          <stop offset="0.73" stopColor="#f2eeff" />
          <stop offset="0.82" stopColor="#3a2a6a" />
          <stop offset="1" stopColor="#050507" />
        </linearGradient>
        <linearGradient id={id("blackchrome")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#000" />
          <stop offset="0.35" stopColor="#2b2b36" />
          <stop offset="0.5" stopColor="#8d8da0" />
          <stop offset="0.6" stopColor="#1a1a22" />
          <stop offset="1" stopColor="#000" />
        </linearGradient>
        <linearGradient id={id("fade")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.85" />
          <stop offset="0.35" stopColor="#000" stopOpacity="0.15" />
          <stop offset="1" stopColor="#000" stopOpacity="0" />
        </linearGradient>
        <linearGradient id={id("glint")} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.75" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id("glow")} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#3b6fe0" stopOpacity="0.45" />
          <stop offset="0.6" stopColor="#8b5cf6" stopOpacity="0.12" />
          <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
        </radialGradient>
        <pattern id={id("carbon")} width="6" height="6" patternUnits="userSpaceOnUse">
          <rect width="6" height="6" fill="#0c0c11" />
          <rect width="3" height="3" fill="#191922" />
          <rect x="3" y="3" width="3" height="3" fill="#191922" />
        </pattern>
        <clipPath id={id("clip")}>
          <path d={BODY} />
        </clipPath>
      </defs>

      {/* underglow */}
      <ellipse cx="320" cy="120" rx="300" ry="95" fill={`url(#${id("glow")})`} />

      {/* suspension arms */}
      <g stroke="#4a4a5c" strokeWidth="4" strokeLinecap="round">
        <line x1="120" y1="58" x2="170" y2="95" />
        <line x1="120" y1="182" x2="170" y2="145" />
        <line x1="455" y1="60" x2="410" y2="100" />
        <line x1="455" y1="180" x2="410" y2="140" />
        <line x1="440" y1="60" x2="470" y2="104" />
        <line x1="440" y1="180" x2="470" y2="136" />
      </g>

      {/* rear wing */}
      <rect x="18" y="38" width="40" height="164" rx="4" fill={`url(#${id("carbon")})`} stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="22" y="44" width="10" height="152" rx="2" fill={`url(#${id("blackchrome")})`} />

      {/* tyres */}
      <g fill="#060609" stroke="#23232c" strokeWidth="2">
        <rect x="70" y="14" width="88" height="46" rx="10" />
        <rect x="70" y="180" width="88" height="46" rx="10" />
        <rect x="420" y="20" width="72" height="40" rx="9" />
        <rect x="420" y="180" width="72" height="40" rx="9" />
      </g>
      <g fill="#9cc0ff" opacity="0.8">
        <rect x="76" y="14" width="76" height="3" rx="1.5" />
        <rect x="76" y="223" width="76" height="3" rx="1.5" />
        <rect x="426" y="20" width="60" height="3" rx="1.5" />
        <rect x="426" y="217" width="60" height="3" rx="1.5" />
      </g>

      {/* chrome body */}
      <path d={BODY} fill={`url(#${id("chrome")})`} />
      {/* black rear half fading into the purple chrome */}
      <path d={BODY} fill={`url(#${id("fade")})`} />
      <g clipPath={`url(#${id("clip")})`}>
        {/* engine cover spine in black chrome */}
        <path d="M58 112 L320 106 L320 134 L58 128 Z" fill={`url(#${id("blackchrome")})`} />
        <path d="M80 119 L300 117 L300 123 L80 121 Z" fill="#9cc0ff" opacity="0.7" />
        {/* moving specular glint */}
        <rect x="-120" y="40" width="90" height="160" fill={`url(#${id("glint")})`} transform="skewX(-20)">
          <animate attributeName="x" values="-160;720;720" keyTimes="0;0.55;1" dur="3.6s" repeatCount="indefinite" />
        </rect>
      </g>
      <path d={BODY} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />

      {/* cockpit + halo */}
      <ellipse cx="335" cy="120" rx="34" ry="17" fill="#020204" />
      <path d="M300 120 Q318 98 360 104 Q372 120 360 136 Q318 142 300 120 Z" fill="none" stroke={`url(#${id("blackchrome")})`} strokeWidth="6" />
      <circle cx="330" cy="120" r="9" fill="#111" stroke="#c9b8ff" strokeWidth="2" />

      {/* number */}
      <text x="232" y="129" textAnchor="middle" fontFamily="var(--font-display), sans-serif" fontWeight="900" fontSize="26" fill="#fff" fontStyle="italic" stroke="#000" strokeWidth="0.6">
        {number}
      </text>

      {/* nose + front wing */}
      <path d="M560 108 L612 116 L612 124 L560 132 Z" fill={`url(#${id("blackchrome")})`} />
      <rect x="586" y="24" width="30" height="192" rx="5" fill={`url(#${id("carbon")})`} stroke="#8b5cf6" strokeWidth="1.5" />
      <rect x="606" y="30" width="6" height="180" rx="3" fill="#3b6fe0" />
    </svg>
  );
}
