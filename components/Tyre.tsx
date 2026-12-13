// Side-on racing tyre with sidewall lettering. Rotate the whole SVG to "roll" it.
export default function TyreSvg({
  color,
  compound,
  label,
  id,
  className,
}: {
  color: string;
  compound: string;
  label: string;
  id: string;
  className?: string;
}) {
  const text = `${compound} · ${label.toUpperCase()} · VR07 RACING · `;
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden>
      <defs>
        <path id={`arc-${id}`} d="M200 200 m-138 0 a138 138 0 1 1 276 0 a138 138 0 1 1 -276 0" />
        <radialGradient id={`rim-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#2a2a38" />
          <stop offset="1" stopColor="#0d0d14" />
        </radialGradient>
      </defs>
      {/* tread */}
      <circle cx="200" cy="200" r="196" fill="#08080c" />
      <circle cx="200" cy="200" r="196" fill="none" stroke="#1c1c26" strokeWidth="8" strokeDasharray="6 10" />
      {/* sidewall */}
      <circle cx="200" cy="200" r="170" fill="#111118" />
      <circle cx="200" cy="200" r="158" fill="none" stroke={color} strokeWidth="6" />
      <text fontFamily="var(--font-display), sans-serif" fontWeight="800" fontSize="21" letterSpacing="3" fill={color}>
        <textPath href={`#arc-${id}`}>{text + text}</textPath>
      </text>
      <circle cx="200" cy="200" r="118" fill="none" stroke={color} strokeWidth="3" opacity="0.6" />
      {/* rim */}
      <circle cx="200" cy="200" r="108" fill={`url(#rim-${id})`} />
      <g stroke="#1d4ed8" strokeWidth="14" strokeLinecap="round">
        {Array.from({ length: 10 }, (_, i) => {
          const a = (i / 10) * Math.PI * 2;
          return (
            <line key={i} x1={200 + Math.cos(a) * 34} y1={200 + Math.sin(a) * 34} x2={200 + Math.cos(a) * 98} y2={200 + Math.sin(a) * 98} />
          );
        })}
      </g>
      <circle cx="200" cy="200" r="36" fill="#0f1b3d" stroke="#9cc0ff" strokeWidth="4" />
      <circle cx="200" cy="200" r="12" fill="#60a5fa" />
    </svg>
  );
}
