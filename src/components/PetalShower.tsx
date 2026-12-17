"use client";

import React from "react";

export type PetalKind = "rose" | "marigold" | "jasmine" | "leaf";

interface ShowerPetal {
  left: number;
  size: number;
  duration: number;
  delay: number;
  driftX: number;
  spin: number;
  flip: number;
  kind: PetalKind;
}

/** Deterministic pseudo-random so the shower looks organic but renders identically each time. */
function rand(seed: number) {
  const x = Math.sin(seed * 9301 + 49297) * 233280;
  return x - Math.floor(x);
}

const KINDS: PetalKind[] = ["rose", "marigold", "jasmine", "rose", "marigold", "leaf", "jasmine", "rose"];

const PETALS: ShowerPetal[] = Array.from({ length: 42 }, (_, i) => ({
  left: rand(i + 1) * 100,
  size: 12 + rand(i + 101) * 12,
  duration: 3.6 + rand(i + 201) * 2.6,
  delay: rand(i + 301) * 1.6,
  driftX: (rand(i + 401) - 0.5) * 140,
  spin: 240 + rand(i + 501) * 360,
  flip: 360 + rand(i + 601) * 540,
  kind: KINDS[i % KINDS.length],
}));

export function PetalShape({ kind }: { kind: PetalKind }) {
  switch (kind) {
    case "rose":
      // Soft blush-white rose petal
      return (
        <>
          <path d="M12 2 C18 5 21 12 18 18 C16 21.5 12 22 12 22 C12 22 8 21.5 6 18 C3 12 6 5 12 2 Z" fill="#FBD3DE" stroke="#EBA3BA" strokeWidth="0.6" />
          <path d="M12 5 C14 9 14 14 12 19" stroke="#F4BCCD" strokeWidth="0.8" fill="none" strokeLinecap="round" />
        </>
      );
    case "marigold":
      // Ruffled marigold petal
      return (
        <path
          d="M12 3 C15 3 18 6 18 10 C19 13 17 17 15 19 C14 21 13 21 12 22 C11 21 10 21 9 19 C7 17 5 13 6 10 C6 6 9 3 12 3 Z"
          fill="#F5A23A"
          stroke="#E0700F"
          strokeWidth="0.6"
        />
      );
    case "jasmine":
      // Five-petal mogra / jasmine floret
      return (
        <g transform="translate(12 12)">
          {[0, 72, 144, 216, 288].map((a) => (
            <ellipse key={a} cx="0" cy="-5.5" rx="3" ry="5.5" fill="#F7A9C2" stroke="#E07FA3" strokeWidth="0.5" transform={`rotate(${a})`} />
          ))}
          <circle r="1.8" fill="#F2C14E" />
        </g>
      );
    case "leaf":
      return (
        <>
          <path d="M12 2 C16.5 6.5 18 12 12 21.5 C6 12 7.5 6.5 12 2 Z" fill="#5F7E45" fillOpacity="0.85" />
          <path d="M12 4 V19" stroke="#D9E3C6" strokeOpacity="0.6" strokeWidth="0.7" />
        </>
      );
  }
}

/**
 * A one-time shower of rose petals, marigold petals and jasmine that falls across
 * the screen, like guests showering the couple (phoolon ki varsha).
 */
export function PetalShower({ active }: { active: boolean }) {
  if (!active) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[60] overflow-hidden" style={{ perspective: "600px" }}>
      {PETALS.map((p, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className="absolute top-0 animate-petal-shower opacity-0 drop-shadow-[0_2px_2px_rgba(122, 31, 75,0.15)]"
          style={
            {
              left: `${p.left}%`,
              width: p.size,
              height: p.size,
              "--duration": `${p.duration}s`,
              "--delay": `${p.delay}s`,
              "--drift-x": `${p.driftX}px`,
              "--spin": `${p.spin}deg`,
              "--flip": `${p.flip}deg`,
            } as React.CSSProperties
          }
        >
          <PetalShape kind={p.kind} />
        </svg>
      ))}
    </div>
  );
}
