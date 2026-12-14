"use client";

import React from "react";
import { PetalShape, type PetalKind } from "@/src/components/PetalShower";

/**
 * Ambient falling flower petals (rose, marigold, jasmine, leaf).
 *
 * Built for performance:
 *  - Pure CSS animations of `transform` / `opacity` only, so they run on the compositor
 *    thread: no JavaScript per frame, no layout, no repaint.
 *  - Each petal is three nested layers with independent timings (fall / sway / tumble),
 *    which gives a natural, non-repeating flutter from very few elements.
 *  - The layer is `contain: strict` and fixed, so it never affects page layout.
 *  - Fewer petals on phones; none at all with "reduce motion" (see globals.css).
 *  - Browsers pause CSS animations automatically in background tabs.
 */
interface FallingPetal {
  left: number;
  size: number;
  fall: number;
  delay: number;
  sway: number;
  swayX: number;
  tumble: number;
  kind: PetalKind;
  desktopOnly: boolean;
}

/**
 * Deterministic pseudo-random: organic looking, identical on server and client.
 * Rounded to 3 decimals because Math.sin's last digits differ between Node and browsers,
 * which would otherwise cause a hydration mismatch.
 */
function rand(seed: number) {
  const x = Math.sin(seed * 7919 + 104729) * 43758.5453;
  return Math.round((x - Math.floor(x)) * 1000) / 1000;
}

/** Fixed-precision number, so the server HTML and the client render are byte-identical. */
const r2 = (n: number) => Math.round(n * 100) / 100;

const KINDS: PetalKind[] = ["rose", "marigold", "jasmine", "rose", "leaf", "marigold", "jasmine", "rose"];
const COUNT = 16;

const PETALS: FallingPetal[] = Array.from({ length: COUNT }, (_, i) => {
  const fall = r2(14 + rand(i + 11) * 10); // 14–24s top to bottom: slow and calm
  return {
    // Spread evenly across the width with a little jitter, so petals never clump
    left: r2(((i + 0.2 + rand(i + 1) * 0.6) / COUNT) * 100),
    size: Math.round(12 + rand(i + 21) * 10),
    fall,
    // Negative delay: the screen starts already gently populated instead of empty
    delay: r2(-rand(i + 31) * fall),
    sway: r2(3.2 + rand(i + 41) * 2.6),
    swayX: Math.round(18 + rand(i + 51) * 34),
    tumble: r2(4 + rand(i + 61) * 5),
    kind: KINDS[i % KINDS.length],
    desktopOnly: i % 2 === 1, // phones get 8 petals, larger screens 16
  };
});

export function AmbientParticles() {
  return (
    <div
      aria-hidden="true"
      className="falling-petals pointer-events-none fixed inset-0 z-30 overflow-hidden"
      style={{ contain: "strict" }}
    >
      {PETALS.map((p, i) => (
        <span
          key={i}
          className={`petal-fall absolute top-0 ${p.desktopOnly ? "max-sm:hidden" : ""}`}
          style={
            {
              left: `${p.left}%`,
              "--fall": `${p.fall}s`,
              "--delay": `${p.delay}s`,
            } as React.CSSProperties
          }
        >
          <span
            className="petal-sway block"
            style={{ "--sway": `${p.sway}s`, "--sway-x": `${p.swayX}px` } as React.CSSProperties}
          >
            <svg
              viewBox="0 0 24 24"
              width={p.size}
              height={p.size}
              className="petal-tumble block"
              style={{ "--tumble": `${p.tumble}s` } as React.CSSProperties}
            >
              <PetalShape kind={p.kind} />
            </svg>
          </span>
        </span>
      ))}
    </div>
  );
}
