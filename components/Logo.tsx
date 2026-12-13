"use client";

import { useEffect, useRef, useState } from "react";

/** Company/org logo with an initials badge fallback when the file is missing. */
export default function Logo({ src, name, size = 48 }: { src?: string; name: string; size?: number }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  // Catch images that 404'd before React hydrated (onError would not fire then).
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  const initials = name
    .replace(/\(.*?\)/g, "")
    .split(/\s+/)
    .filter((w) => /^[A-Z]/.test(w))
    .slice(0, 2)
    .map((w) => w[0])
    .join("");
  if (!src || failed) {
    return (
      <span className="logo logo-fallback" style={{ width: size, height: size, fontSize: size * 0.36 }} aria-hidden>
        {initials || name[0]}
      </span>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img ref={ref} className="logo" src={src} alt={`${name} logo`} width={size} height={size} onError={() => setFailed(true)} />
  );
}
