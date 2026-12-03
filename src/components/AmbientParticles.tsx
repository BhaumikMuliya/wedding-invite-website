"use client";

import React from "react";
import { weddingData } from "@/src/data/weddingData";

interface PetalConfig {
  left: string;
  size: number;
  duration: string;
  delay: string;
  driftX: string;
  spin: string;
  variant: "whiteFloral" | "yellowFlower" | "greenLeaf";
}

const PETALS: PetalConfig[] = [
  { left: "7%", size: 15, duration: "16s", delay: "-2s", driftX: "24px", spin: "240deg", variant: "yellowFlower" },
  { left: "19%", size: 13, duration: "21s", delay: "-8s", driftX: "-18px", spin: "310deg", variant: "greenLeaf" },
  { left: "34%", size: 14, duration: "18s", delay: "-5s", driftX: "26px", spin: "200deg", variant: "whiteFloral" },
  { left: "51%", size: 12, duration: "23s", delay: "-11s", driftX: "-20px", spin: "280deg", variant: "yellowFlower" },
  { left: "68%", size: 14, duration: "17s", delay: "-4s", driftX: "18px", spin: "220deg", variant: "greenLeaf" },
  { left: "83%", size: 14, duration: "20s", delay: "-14s", driftX: "-24px", spin: "300deg", variant: "whiteFloral" },
  { left: "92%", size: 12, duration: "19s", delay: "-7s", driftX: "-14px", spin: "250deg", variant: "yellowFlower" },
];

const GOLD_DUST = [
  { left: "14%", top: "18%", duration: "6.5s", delay: "0s", dustX: "10px" },
  { left: "82%", top: "24%", duration: "7.5s", delay: "-2s", dustX: "-12px" },
  { left: "26%", top: "52%", duration: "8s", delay: "-4s", dustX: "8px" },
  { left: "74%", top: "64%", duration: "6s", delay: "-1s", dustX: "-9px" },
  { left: "48%", top: "38%", duration: "7s", delay: "-3s", dustX: "12px" },
  { left: "60%", top: "82%", duration: "8.5s", delay: "-5s", dustX: "-10px" },
];

const VARIANT_COLORS: Record<
  PetalConfig["variant"],
  { fill: string; shade: string; stroke: string }
> = {
  whiteFloral: { fill: "#FFFFFF", shade: "#E5DFC8", stroke: "#C59B27" },
  yellowFlower: { fill: "#F2C14E", shade: "#E8A317", stroke: "#C59B27" },
  greenLeaf: { fill: "#5A7D5E", shade: "#2D5037", stroke: "#2D5037" },
};

/**
 * Lightweight, GPU-composited dropping white petals, yellow blossoms, and green leaves.
 */
export function AmbientParticles() {
  const customPetalSrc = weddingData.assets.petalImage;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-10 overflow-hidden"
    >
      {PETALS.map((petal, idx) => {
        const style = {
          left: petal.left,
          width: petal.size,
          height: petal.size,
          "--duration": petal.duration,
          "--delay": petal.delay,
          "--drift-x": petal.driftX,
          "--spin": petal.spin,
        } as React.CSSProperties;

        if (customPetalSrc) {
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={`petal-${idx}`}
              src={customPetalSrc}
              alt=""
              style={style}
              className="absolute -top-6 animate-float-petal opacity-0 object-contain"
            />
          );
        }

        const palette = VARIANT_COLORS[petal.variant];

        return (
          <svg
            key={`petal-${idx}`}
            viewBox="0 0 24 24"
            style={style}
            className="absolute -top-6 animate-float-petal opacity-0"
          >
            {petal.variant === "greenLeaf" ? (
              <>
                <path
                  d="M12 2C16.5 6.5 18 12 12 21.5C6 12 7.5 6.5 12 2Z"
                  fill={palette.fill}
                  fillOpacity="0.65"
                />
                <path
                  d="M12 4V19"
                  stroke={palette.shade}
                  strokeOpacity="0.5"
                  strokeWidth="0.9"
                />
              </>
            ) : (
              <>
                <path
                  d="M12 2.5C16.5 6 19.5 11.5 16.5 17.5C15 20.3 12 22 12 22C12 22 9 20.3 7.5 17.5C4.5 11.5 7.5 6 12 2.5Z"
                  fill={palette.fill}
                  fillOpacity="0.8"
                  stroke={palette.stroke}
                  strokeOpacity="0.28"
                  strokeWidth="0.7"
                />
                <path
                  d="M12 4C14 8 14.5 13 12 20"
                  stroke={palette.shade}
                  strokeOpacity="0.4"
                  strokeWidth="0.8"
                  strokeLinecap="round"
                  fill="none"
                />
              </>
            )}
          </svg>
        );
      })}

      {GOLD_DUST.map((mote, idx) => (
        <span
          key={`dust-${idx}`}
          style={
            {
              left: mote.left,
              top: mote.top,
              "--duration": mote.duration,
              "--delay": mote.delay,
              "--dust-x": mote.dustX,
            } as React.CSSProperties
          }
          className="absolute h-1.5 w-1.5 rounded-full bg-[#E8A317]/45 blur-[0.5px] animate-gold-dust"
        />
      ))}
    </div>
  );
}
