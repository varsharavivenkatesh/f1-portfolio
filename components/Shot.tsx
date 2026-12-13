"use client";

import { useEffect, useRef, useState } from "react";

/** Project screenshot slot. Shows a "car under covers" placeholder until an image exists. */
export default function Shot({ src, name, bay }: { src?: string; name: string; bay: string }) {
  const [failed, setFailed] = useState(!src);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setFailed(true);
  }, []);
  return (
    <div className="shot">
      {!failed && src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={src} alt={`${name} screenshot`} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <div className="shot-empty" aria-hidden>
          <svg viewBox="0 0 120 40" width="46%">
            <path d="M6 28 Q10 14 30 12 L62 10 Q86 10 100 18 L114 22 L114 28 Z" fill="none" stroke="currentColor" strokeWidth="2" strokeDasharray="4 4" />
            <circle cx="30" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="92" cy="30" r="6" fill="none" stroke="currentColor" strokeWidth="2" />
          </svg>
          <span>Bay {bay} · screenshot coming soon</span>
        </div>
      )}
    </div>
  );
}
