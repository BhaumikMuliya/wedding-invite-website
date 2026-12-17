"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { RitualIconKey } from "@/src/data/weddingData";
import { useScrollRoot } from "@/src/components/ScrollRoot";

/**
 * Delicate hanging golden Indian lantern (Fanoos) SVG for the palace door archway.
 */
export function HangingLantern({ className = "w-9 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="lanternGlow" cx="50%" cy="55%" r="50%">
          <stop offset="0%" stopColor="#FFF5CC" stopOpacity="0.95" />
          <stop offset="60%" stopColor="#F2C14E" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#F08A24" stopOpacity="0" />
        </radialGradient>
      </defs>
      {/* Hanging chain */}
      <line x1="20" y1="0" x2="20" y2="56" stroke="#C59B27" strokeWidth="1.2" strokeDasharray="3 2" />
      <circle cx="20" cy="58" r="2.2" stroke="#C59B27" strokeWidth="1.2" />
      {/* Lantern dome */}
      <path d="M12 68 Q20 58 28 68 Z" fill="#C59B27" />
      {/* Lantern body & warm glow */}
      <rect x="12" y="68" width="16" height="24" rx="2" fill="url(#lanternGlow)" stroke="#C59B27" strokeWidth="1.2" />
      <line x1="20" y1="68" x2="20" y2="92" stroke="#C59B27" strokeOpacity="0.6" strokeWidth="0.9" />
      {/* Lantern base */}
      <path d="M11 92 H29 L24 98 H16 Z" fill="#C59B27" />
      <circle cx="20" cy="101" r="1.8" fill="#F08A24" />
    </svg>
  );
}

/**
 * Transparent corner botanical clusters (white flowers, yellow blossoms, sage-green leaves)
 * inspired by the airy watercolor corner framing in the reference templates.
 */
export function CornerBotanicals() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
      {/* Top-Left Cascading Green Leaves */}
      <svg viewBox="0 0 140 160" fill="none" className="absolute -top-2 -left-2 w-28 sm:w-32 h-auto opacity-85">
        <path d="M10 0 C22 42 30 85 52 128" stroke="#4B6A36" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M20 28 C8 38 6 52 14 62 C24 52 26 38 20 28 Z" fill="#5F7E45" fillOpacity="0.72" />
        <path d="M28 52 C42 46 54 52 58 64 C44 66 34 60 28 52 Z" fill="#74924F" fillOpacity="0.68" />
        <path d="M35 80 C22 86 18 100 24 112 C36 104 40 90 35 80 Z" fill="#7A1F4B" fillOpacity="0.58" />
        <path d="M44 102 C56 98 68 106 70 118 C58 118 48 112 44 102 Z" fill="#5F7E45" fillOpacity="0.65" />
        <circle cx="52" cy="128" r="3" fill="#F2C14E" fillOpacity="0.85" />
      </svg>

      {/* Top-Right White Floral + Yellow Blossom + Green Leaves */}
      <svg viewBox="0 0 160 160" fill="none" className="absolute -top-2 -right-2 w-32 sm:w-36 h-auto opacity-90">
        <path d="M150 8 C122 26 98 48 76 76" stroke="#4B6A36" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M118 28 C102 18 86 22 78 32 C92 38 106 36 118 28 Z" fill="#5F7E45" fillOpacity="0.7" />
        <path d="M128 54 C138 68 134 86 122 94 C116 78 118 64 128 54 Z" fill="#74924F" fillOpacity="0.68" />
        <path d="M98 58 C84 64 76 78 80 90 C94 84 102 70 98 58 Z" fill="#7A1F4B" fillOpacity="0.52" />
        {/* White Rose / Gardenia */}
        <g transform="translate(124, 34)">
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" fillOpacity="0.92" stroke="#C59B27" strokeOpacity="0.3" strokeWidth="0.9" />
          <circle cx="-6" cy="-4" r="9" fill="#FDF5F3" stroke="#C59B27" strokeOpacity="0.25" strokeWidth="0.7" />
          <circle cx="6" cy="4" r="9" fill="#FFFFFF" stroke="#C59B27" strokeOpacity="0.25" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="4" fill="#F2C14E" fillOpacity="0.85" />
        </g>
        {/* Small Yellow Blossom */}
        <g transform="translate(92, 46)">
          <circle cx="0" cy="0" r="7" fill="#F2C14E" fillOpacity="0.85" stroke="#C59B27" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#F08A24" />
        </g>
      </svg>

      {/* Bottom-Left White Floral + Yellow Blossom */}
      <svg viewBox="0 0 150 150" fill="none" className="absolute -bottom-2 -left-2 w-28 sm:w-32 h-auto opacity-85">
        <path d="M10 140 C34 114 58 92 84 74" stroke="#4B6A36" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M44 106 C38 88 46 72 58 66 C60 82 54 96 44 106 Z" fill="#5F7E45" fillOpacity="0.65" />
        <path d="M56 122 C74 128 90 120 96 108 C80 106 66 112 56 122 Z" fill="#74924F" fillOpacity="0.65" />
        <g transform="translate(32, 118)">
          <circle cx="0" cy="0" r="14" fill="#FFFFFF" fillOpacity="0.9" stroke="#C59B27" strokeOpacity="0.3" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="3.5" fill="#F2C14E" />
        </g>
        <circle cx="64" cy="96" r="6" fill="#F2C14E" fillOpacity="0.82" />
      </svg>

      {/* Bottom-Right Green Leaves */}
      <svg viewBox="0 0 140 150" fill="none" className="absolute -bottom-2 -right-2 w-28 sm:w-32 h-auto opacity-80">
        <path d="M132 146 C116 108 102 72 80 38" stroke="#4B6A36" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M116 112 C128 100 130 84 122 74 C112 86 110 100 116 112 Z" fill="#5F7E45" fillOpacity="0.7" />
        <path d="M104 88 C90 92 80 84 78 72 C92 72 100 78 104 88 Z" fill="#74924F" fillOpacity="0.65" />
        <path d="M92 60 C104 54 108 40 102 30 C90 38 86 50 92 60 Z" fill="#7A1F4B" fillOpacity="0.55" />
        <circle cx="80" cy="38" r="3" fill="#F2C14E" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

/**
 * Thin botanical green-to-gold-to-yellow scroll-progress thread fixed at the top of the viewport.
 */
export function ScrollProgressThread() {
  const scrollRoot = useScrollRoot();
  const { scrollYProgress } = useScroll({ container: scrollRoot });
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#7A1F4B]/10 pointer-events-none"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#7A1F4B] via-[#C59B27] to-[#F08A24] shadow-[0_0_8px_rgba(240, 138, 36,0.55)]"
      />
    </div>
  );
}

/**
 * Transparent watercolor-styled Indian Heritage Palace & Botanical Mandap SVG
 * anchored at the bottom of the first screen (zero opaque background box).
 */
export function HeritageVenueBackdrop({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 520 230"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="hillGrad" x1="0" y1="30" x2="0" y2="155" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#E3A3BC" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#F6DAE2" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="palaceWall" x1="0" y1="80" x2="0" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#F7DDE4" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="domeGold" x1="0" y1="45" x2="0" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2C14E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#C59B27" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="waterGrad" x1="0" y1="175" x2="0" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F1C9D6" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FDF5F3" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft distant Aravalli / heritage hills */}
      <path
        d="M0 138 Q75 78 155 118 T305 102 T445 120 L520 96 L520 175 L0 175 Z"
        fill="url(#hillGrad)"
      />
      <path
        d="M0 150 Q110 108 210 132 T410 118 L520 135 L520 175 L0 175 Z"
        fill="#D98AAB"
        fillOpacity="0.16"
      />

      {/* Side lush green foliage clusters */}
      <g fill="#5F7E45" fillOpacity="0.52">
        <ellipse cx="42" cy="145" rx="34" ry="24" />
        <ellipse cx="82" cy="152" rx="28" ry="18" />
        <ellipse cx="478" cy="146" rx="36" ry="23" />
        <ellipse cx="436" cy="154" rx="26" ry="17" />
      </g>
      <g fill="#7A1F4B" fillOpacity="0.35">
        <ellipse cx="122" cy="154" rx="22" ry="15" />
        <ellipse cx="398" cy="154" rx="22" ry="15" />
      </g>

      {/* Palace side wings & colonnade */}
      <rect x="65" y="142" width="115" height="33" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.35" strokeWidth="0.8" />
      <rect x="340" y="142" width="115" height="33" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.35" strokeWidth="0.8" />
      {[82, 102, 122, 142, 358, 378, 398, 418].map((x) => (
        <path
          key={x}
          d={`M${x} 175 V155 Q${x + 6} 148 ${x + 12} 155 V175 Z`}
          fill="#7A1F4B"
          fillOpacity="0.14"
        />
      ))}

      {/* Left & Right Chhatri Pavilions */}
      {[155, 365].map((cx) => (
        <g key={cx}>
          <rect x={cx - 18} y="122" width="36" height="53" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d={`M${cx - 15} 122 Q${cx} 96 ${cx + 15} 122 Z`} fill="url(#domeGold)" />
          <line x1={cx} y1="92" x2={cx} y2="103" stroke="#C59B27" strokeWidth="1.2" />
          <path d={`M${cx - 8} 175 V146 Q${cx} 136 ${cx + 8} 146 V175 Z`} fill="#7A1F4B" fillOpacity="0.18" />
        </g>
      ))}

      {/* Grand Central Royal Palace / Mandap */}
      <rect x="190" y="108" width="140" height="67" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.5" strokeWidth="1" />
      {/* Upper terrace & balustrade */}
      <rect x="206" y="96" width="108" height="12" fill="#FFFFFF" fillOpacity="0.9" stroke="#C59B27" strokeOpacity="0.4" strokeWidth="0.8" />

      {/* Central Grand Golden Dome */}
      <path d="M230 96 C230 62 260 52 260 52 C260 52 290 62 290 96 Z" fill="url(#domeGold)" />
      <line x1="260" y1="38" x2="260" y2="53" stroke="#C59B27" strokeWidth="1.5" />
      <circle cx="260" cy="44" r="2.2" fill="#F08A24" />

      {/* Flanking smaller domes */}
      <path d="M204 96 C204 78 218 73 218 73 C218 73 232 78 232 96 Z" fill="url(#domeGold)" fillOpacity="0.88" />
      <path d="M288 96 C288 78 302 73 302 73 C302 73 316 78 316 96 Z" fill="url(#domeGold)" fillOpacity="0.88" />

      {/* Central Cusped Archway */}
      <path
        d="M242 175 V136 Q260 116 278 136 V175 Z"
        fill="#7A1F4B"
        fillOpacity="0.16"
        stroke="#C59B27"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {[204, 222, 288, 306].map((x) => (
        <path
          key={x}
          d={`M${x} 175 V142 Q${x + 6} 134 ${x + 12} 142 V175 Z`}
          fill="#7A1F4B"
          fillOpacity="0.13"
        />
      ))}

      {/* Calm Water & Soft Reflection */}
      <rect x="0" y="175" width="520" height="55" fill="url(#waterGrad)" />
      <path d="M234 184 H286 M215 194 H305 M145 188 H185 M335 188 H375" stroke="#C59B27" strokeOpacity="0.28" strokeWidth="1" strokeLinecap="round" />

      {/* Foreground White Floral & Yellow Marigold Clusters with Green Leaves */}
      {[
        { x: 26, y: 196 },
        { x: 58, y: 205 },
        { x: 462, y: 204 },
        { x: 494, y: 195 },
      ].map((pos, i) => (
        <g key={i} transform={`translate(${pos.x}, ${pos.y})`}>
          <path d="M0 0 C-7 -9 -3 -18 0 -22 C3 -18 7 -9 0 0 Z" fill="#4B6A36" fillOpacity="0.7" transform="rotate(-28)" />
          <path d="M0 0 C-7 -9 -3 -18 0 -22 C3 -18 7 -9 0 0 Z" fill="#74924F" fillOpacity="0.7" transform="rotate(26)" />
          <circle cx="-6" cy="-6" r="5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.8" />
          <circle cx="7" cy="-5" r="4.5" fill="#F2C14E" stroke="#C59B27" strokeWidth="0.8" />
          <circle cx="0" cy="-11" r="4" fill="#F08A24" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Transparent SVG botanical garland divider (white flowers, yellow blossoms, green leaves).
 */
export function FloralGarlandDivider({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`w-full flex justify-center py-3 ${className}`}>
      <svg
        viewBox="0 0 320 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full max-w-[290px] h-10"
      >
        <path d="M18 22 H125 M195 22 H302" stroke="#C59B27" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round" />
        {/* Left & Right leaves */}
        <path d="M135 22 C122 14 114 14 106 20 C115 24 124 25 135 22 Z" fill="#5F7E45" fillOpacity="0.72" />
        <path d="M185 22 C198 14 206 14 214 20 C205 24 196 25 185 22 Z" fill="#5F7E45" fillOpacity="0.72" />
        <path d="M148 22 C138 30 128 31 120 26 C128 21 138 20 148 22 Z" fill="#7A1F4B" fillOpacity="0.55" />
        <path d="M172 22 C182 30 192 31 200 26 C192 21 182 20 172 22 Z" fill="#7A1F4B" fillOpacity="0.55" />

        {/* Flanking white jasmine buds */}
        <circle cx="141" cy="22" r="4.5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.9" />
        <circle cx="179" cy="22" r="4.5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.9" />

        {/* Center yellow marigold blossom */}
        <circle cx="160" cy="22" r="7" fill="#F2C14E" stroke="#C59B27" strokeWidth="1" />
        <circle cx="160" cy="22" r="2.8" fill="#F08A24" />
      </svg>
    </div>
  );
}

/**
 * Small airy botanical leaf & flower sprig for whitespace accents.
 */
export function BotanicalSprig({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <path d="M18 30 C18 20 18 14 18 8" stroke="#7A1F4B" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M18 22 C12 20 9 15 10 11 C14 12 17 16 18 22 Z" fill="#5F7E45" fillOpacity="0.65" />
      <path d="M18 19 C24 17 27 12 26 8 C22 9 19 13 18 19 Z" fill="#5F7E45" fillOpacity="0.65" />
      <circle cx="18" cy="8" r="3.5" fill="#F2C14E" stroke="#C59B27" strokeWidth="0.8" />
    </svg>
  );
}

export function GaneshaIcon({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M32 7L27 15H37L32 7Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M24 18C26.5 15.5 37.5 15.5 40 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M32 19V24" stroke="#F08A24" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 21C15 21 12 27 14 33C15.5 37 19.5 37.5 22 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M42 21C49 21 52 27 50 33C48.5 37 44.5 37.5 42 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="27" cy="26.5" r="1.2" fill="currentColor" />
      <circle cx="37" cy="26.5" r="1.2" fill="currentColor" />
      <path d="M32 28C32 34 32 38 35.5 41C38.5 43.5 42 41.5 41 38.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 39C21 46 25.5 51 32 51C38.5 51 43 46 42 39" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19 54C23 52 27.5 53.5 32 56C36.5 53.5 41 52 45 54" stroke="#7A1F4B" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MandalaDivider({ className = "" }: { className?: string }) {
  const scrollRoot = useScrollRoot();
  const { scrollYProgress } = useScroll({ container: scrollRoot });
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 py-4 ${className}`}
    >
      <div className="h-px flex-1 max-w-[96px] bg-gradient-to-r from-transparent to-[#7A1F4B]/30" />
      <motion.div style={{ rotate: scrollRotate }} className="relative">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-[#7A1F4B] animate-mandala-slow"
        >
          <circle cx="32" cy="32" r="24" stroke="#C59B27" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="32" cy="32" r="14" stroke="#7A1F4B" strokeWidth="1" strokeOpacity="0.45" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 32 32)`}>
              <path
                d="M32 6C35 12 35 17 32 20C29 17 29 12 32 6Z"
                stroke="#7A1F4B"
                strokeWidth="1"
                fill={angle % 90 === 0 ? "#F08A24" : "#D94F86"}
                fillOpacity="0.28"
              />
            </g>
          ))}
          <circle cx="32" cy="32" r="4" fill="#F08A24" stroke="#7A1F4B" strokeWidth="1.2" />
        </svg>
      </motion.div>
      <div className="h-px flex-1 max-w-[96px] bg-gradient-to-l from-transparent to-[#7A1F4B]/30" />
    </div>
  );
}

/**
 * Custom minimalist ritual SVG icons for the Gujarati wedding ceremonies.
 */
export function RitualIcon({
  icon,
  className = "w-7 h-7",
}: {
  icon: RitualIconKey;
  className?: string;
}) {
  switch (icon) {
    case "ganesha":
      return <GaneshaIcon className={className} />;
    case "haldi":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 24H37C37 32 31.5 37 24 37C16.5 37 11 32 11 24Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="#F08A24"
            fillOpacity="0.22"
          />
          <path d="M16 40H32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="15" r="4" stroke="#F08A24" strokeWidth="1.5" />
          <path
            d="M24 8V10M24 20V22M17 15H19M29 15H31M19 10L20.5 11.5M27.5 18.5L29 20M29 10L27.5 11.5M20.5 18.5L19 20"
            stroke="#F08A24"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case "mandap":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 18C12 10 20 8 24 8C28 8 36 10 40 18" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M12 18V40M36 18V40M17 20V40M31 20V40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 40H40" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <path
            d="M21 26C21 23.5 24 21 24 21C24 21 27 23.5 27 26C27 27.8 25.7 29 24 29C22.3 29 21 27.8 21 26Z"
            fill="#F08A24"
            fillOpacity="0.38"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "grahshanti":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M18 19H30L28 23C32 25 34 29 33 34C32 38 28.5 40 24 40C19.5 40 16 38 15 34C14 29 16 25 20 23L18 19Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="#F08A24"
            fillOpacity="0.16"
          />
          <circle cx="24" cy="15" r="3.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 18C15 15 13 13 12 11M30 18C33 15 35 13 36 11M24 11V7" stroke="#7A1F4B" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M21 31H27M24 28V34" stroke="#F08A24" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "lunch":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="25" r="15" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="25" r="11" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="19" cy="20" r="2.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="29" cy="20" r="2.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="24" cy="29" r="3.5" fill="#F08A24" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "baarat":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="25" rx="4" ry="9" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="34" cy="25" rx="4" ry="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14 16H34M14 34H34" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 17L24 33L30 17" stroke="#C59B27" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M20 11L17 7M28 11L31 7" stroke="#F08A24" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "hastmelap":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="19" cy="24" r="9" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="29" cy="24" r="9" stroke="#F08A24" strokeWidth="1.6" />
          <path d="M24 14L26 11L24 8L22 11L24 14Z" fill="#F08A24" stroke="currentColor" strokeWidth="1.1" />
          <path d="M24 34V40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "mosalu":
      // Mosalu: the maternal family's thaal of gifts: folded sarees topped with a coconut.
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="24" cy="37" rx="16" ry="4.5" stroke="currentColor" strokeWidth="1.6" fill="#C59B27" fillOpacity="0.2" />
          <path d="M13 34V28.5C13 27.7 13.7 27 14.5 27H33.5C34.3 27 35 27.7 35 28.5V34" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M15 27V22.5C15 21.7 15.7 21 16.5 21H31.5C32.3 21 33 21.7 33 22.5V27" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="#D94F86" fillOpacity="0.16" />
          <path d="M13 31H35" stroke="#F08A24" strokeWidth="1.3" />
          <path d="M15 24H33" stroke="#C59B27" strokeWidth="1.1" strokeDasharray="1.5 1.5" />
          <ellipse cx="24" cy="15" rx="4.6" ry="5.4" stroke="currentColor" strokeWidth="1.5" fill="#F08A24" fillOpacity="0.25" />
          <path d="M24 9.6C23 7.5 21 6.5 19.5 6.5M24 9.6C25 7.5 27 6.5 28.5 6.5M24 9.6V6" stroke="#5F7E45" strokeWidth="1.3" strokeLinecap="round" />
        </svg>
      );
    case "dinner":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M11 28H37C35.5 34.5 30.5 38 24 38C17.5 38 12.5 34.5 11 28Z"
            stroke="currentColor"
            strokeWidth="1.6"
            fill="#C59B27"
            fillOpacity="0.2"
          />
          <path
            d="M24 14C24 14 28 19 28 22.5C28 24.7 26.2 26.5 24 26.5C21.8 26.5 20 24.7 20 22.5C20 19 24 14 24 14Z"
            fill="#F08A24"
            fillOpacity="0.45"
            stroke="#F08A24"
            strokeWidth="1.4"
          />
          <circle cx="14" cy="14" r="1.2" fill="currentColor" />
          <circle cx="35" cy="16" r="1.2" fill="currentColor" />
          <circle cx="31" cy="10" r="1" fill="#F08A24" />
        </svg>
      );
  }
}

/* ------------------------------------------------------------------ */
/*  Indian ornament set: toran, paisley, mandala watermark, corners    */
/* ------------------------------------------------------------------ */

/** A white mogra (jasmine) bloom: pointed petals with a faint blush-gold edge so it reads on blush paper. */
function Mogra({ x, y, r = 7, petals = 6 }: { x: number; y: number; r?: number; petals?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: petals }).map((_, i) => (
        <path
          key={i}
          d={`M0 0 C${r * 0.42} ${-r * 0.35} ${r * 0.3} ${-r * 0.85} 0 ${-r} C${-r * 0.3} ${-r * 0.85} ${-r * 0.42} ${-r * 0.35} 0 0 Z`}
          fill="#FFFFFF"
          stroke="#B97A86"
          strokeOpacity="0.85"
          strokeWidth="0.6"
          transform={`rotate(${(i * 360) / petals + (petals === 5 ? 0 : 30)})`}
        />
      ))}
      {/* faint blush vein down each petal gives the white bloom some depth */}
      {Array.from({ length: petals }).map((_, i) => (
        <line
          key={`v${i}`}
          x1="0"
          y1={-r * 0.25}
          x2="0"
          y2={-r * 0.75}
          stroke="#EBB3C3"
          strokeWidth="0.5"
          strokeLinecap="round"
          transform={`rotate(${(i * 360) / petals + (petals === 5 ? 0 : 30)})`}
        />
      ))}
      <circle r={r * 0.2} fill="#F6E3A8" stroke="#D9B44A" strokeOpacity="0.6" strokeWidth="0.3" />
    </g>
  );
}

/** A small rani-pink rose bud tucked among the white blooms. */
function RoseBud({ x, y, r = 3.6 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="#E0659A" />
      <path d={`M${-r * 0.55} ${r * 0.1} C${-r * 0.2} ${-r * 0.55} ${r * 0.35} ${-r * 0.5} ${r * 0.5} 0`} stroke="#A8336C" strokeWidth="0.6" fill="none" strokeLinecap="round" />
      <circle r={r * 0.32} fill="#C2457E" />
    </g>
  );
}

/** A single jasmine bud on a strand: a slim white teardrop. */
function JasmineBud({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 3.2} C${x + 2.3} ${y - 1} ${x + 2} ${y + 2.4} ${x} ${y + 3.2} C${x - 2} ${y + 2.4} ${x - 2.3} ${y - 1} ${x} ${y - 3.2} Z`}
      fill="#FFFFFF"
      stroke="#B97A86"
      strokeOpacity="0.85"
      strokeWidth="0.55"
    />
  );
}

/** Mango leaf (aam patta) used in torans. */
function MangoLeaf({ x, y, rot = 0, s = 1, shade = "#4B6A36" }: { x: number; y: number; rot?: number; s?: number; shade?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <path d="M0 0 C6 6 7 16 0 26 C-7 16 -6 6 0 0 Z" fill={shade} fillOpacity="0.85" />
      <path d="M0 2 V23" stroke="#D9E3C6" strokeOpacity="0.55" strokeWidth="0.6" />
    </g>
  );
}

/**
 * Traditional toran: a white mogra (jasmine) rope dotted with rani-pink rose buds, with
 * hanging jasmine strands and mango leaves.
 * Each pendant sways independently for a gentle, hand-hung feel.
 */
export function Toran({ className = "w-full h-16", count = 9 }: { className?: string; count?: number }) {
  const width = 480;
  const step = width / (count + 1);
  return (
    <svg viewBox={`0 0 ${width} 90`} fill="none" className={className} aria-hidden="true" preserveAspectRatio="xMidYMin meet">
      {/* Scalloped mogra rope */}
      <path
        d={Array.from({ length: count + 1 })
          .map((_, i) => `${i === 0 ? "M0 6" : ""} Q${step * i + step / 2} 22 ${step * (i + 1)} 6`)
          .join(" ")}
        stroke="#C59B27"
        strokeOpacity="0.55"
        strokeWidth="1.2"
      />
      {Array.from({ length: (count + 1) * 4 }).map((_, i) => {
        const t = (i + 0.5) / 4;
        const seg = Math.floor(t);
        const local = t - seg;
        const x = step * t;
        const y = 6 + 16 * 4 * local * (1 - local) * 0.5;
        if (seg > count) return null;
        // Every fourth flower on the rope is a pink rose bud, the rest white mogra.
        return i % 4 === 2 ? <RoseBud key={`m${i}`} x={x} y={y + 1} r={3.4} /> : <Mogra key={`m${i}`} x={x} y={y + 1} r={5.8} />;
      })}
      {/* Pendants */}
      {Array.from({ length: count }).map((_, i) => {
        const x = step * (i + 1);
        const long = i % 2 === 0;
        return (
          <g
            key={`p${i}`}
            className="animate-toran"
            style={{ transformOrigin: `${x}px 6px`, transformBox: "view-box", "--duration": `${3.6 + (i % 3) * 0.6}s`, "--delay": `${-i * 0.4}s` } as React.CSSProperties}
          >
            <line x1={x} y1="6" x2={x} y2={long ? 56 : 40} stroke="#C59B27" strokeOpacity="0.6" strokeWidth="0.8" />
            {/* Jasmine buds strand */}
            {Array.from({ length: long ? 5 : 3 }).map((_, j) => (
              <JasmineBud key={j} x={x} y={14 + j * 8} />
            ))}
            <Mogra x={x} y={long ? 62 : 46} r={7.6} petals={8} />
            <RoseBud x={x} y={long ? 62 : 46} r={2.2} />
            <MangoLeaf x={x - 2} y={long ? 66 : 50} rot={18} s={0.7} />
            <MangoLeaf x={x + 2} y={long ? 66 : 50} rot={-18} s={0.7} shade="#5F7E45" />
          </g>
        );
      })}
      {/* Mango leaves along the rope */}
      {Array.from({ length: count + 1 }).map((_, i) => (
        <MangoLeaf key={`l${i}`} x={step * i + step / 2} y={12} rot={i % 2 ? 12 : -12} s={0.55} shade={i % 2 ? "#5F7E45" : "#4B6A36"} />
      ))}
    </svg>
  );
}

/** Ornamental paisley (kairi / buta) line motif. Use with low opacity as a watermark. */
export function PaisleyMotif({ className = "w-16 h-20", color = "#C59B27" }: { className?: string; color?: string }) {
  return (
    <svg viewBox="0 0 80 100" fill="none" className={className} aria-hidden="true">
      <path
        d="M40 96 C14 96 4 76 8 56 C12 34 32 22 46 14 C54 9 58 4 56 2 C66 8 72 20 70 34 C68 52 66 70 58 84 C54 91 48 96 40 96 Z"
        stroke={color}
        strokeWidth="1.4"
      />
      <path
        d="M40 88 C22 88 15 74 18 59 C21 44 34 35 45 28 C51 24 55 20 56 16 C61 24 62 34 61 44 C59 60 56 72 51 80 C48 85 44 88 40 88 Z"
        stroke={color}
        strokeWidth="0.9"
        strokeDasharray="2 2.5"
      />
      <circle cx="38" cy="64" r="10" stroke={color} strokeWidth="1" />
      {Array.from({ length: 8 }).map((_, i) => (
        <path key={i} d="M38 64 m0 -10 c2.5 -4 2.5 -7 0 -9 c-2.5 2 -2.5 5 0 9 Z" stroke={color} strokeWidth="0.8" transform={`rotate(${i * 45} 38 64)`} />
      ))}
      <circle cx="38" cy="64" r="2.5" fill={color} />
      <path d="M44 40 C48 36 52 36 54 30" stroke={color} strokeWidth="0.9" strokeLinecap="round" />
      <circle cx="54" cy="29" r="1.6" fill={color} />
    </svg>
  );
}

/** Large, very faint rotating mandala used behind the couple's names. */
export function MandalaWatermark({ className = "w-[420px] h-[420px]" }: { className?: string }) {
  const rings = [
    { r: 40, petals: 8, len: 22 },
    { r: 70, petals: 16, len: 24 },
    { r: 102, petals: 24, len: 26 },
    { r: 136, petals: 32, len: 22 },
  ];
  return (
    <svg viewBox="0 0 320 320" fill="none" className={className} aria-hidden="true">
      <g transform="translate(160 160)" stroke="#C59B27" strokeWidth="0.8">
        {rings.map((ring, ri) => (
          <g key={ri}>
            <circle r={ring.r} strokeOpacity="0.8" strokeDasharray={ri % 2 ? "2 3" : undefined} />
            {Array.from({ length: ring.petals }).map((_, i) => (
              <path
                key={i}
                d={`M0 ${-ring.r} C${ring.len * 0.35} ${-ring.r - ring.len * 0.4} ${ring.len * 0.2} ${-ring.r - ring.len * 0.85} 0 ${-ring.r - ring.len} C${-ring.len * 0.2} ${-ring.r - ring.len * 0.85} ${-ring.len * 0.35} ${-ring.r - ring.len * 0.4} 0 ${-ring.r} Z`}
                transform={`rotate(${(360 / ring.petals) * i + (ri % 2 ? 180 / ring.petals : 0)})`}
                fill={ri === 0 ? "#F08A24" : "none"}
                fillOpacity="0.25"
              />
            ))}
          </g>
        ))}
        <circle r="14" fill="#F08A24" fillOpacity="0.25" />
        <circle r="5" fill="#C59B27" fillOpacity="0.6" />
      </g>
    </svg>
  );
}

/**
 * Canva watercolor corner bouquet. The source has a white background, so we
 * multiply-blend it into the paper. `corner` flips it to any of the four corners.
 */
export function FloralCorner({
  src,
  corner,
  className = "w-44",
}: {
  src: string;
  corner: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}) {
  const transform = {
    "bottom-left": "none",
    "top-left": "scaleY(-1)",
    "top-right": "rotate(180deg)",
    "bottom-right": "scaleX(-1)",
  }[corner];
  const position = {
    "bottom-left": "bottom-0 left-0",
    "top-left": "top-0 left-0",
    "top-right": "top-0 right-0",
    "bottom-right": "bottom-0 right-0",
  }[corner];
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      aria-hidden="true"
      draggable={false}
      style={{ transform }}
      className={`pointer-events-none select-none absolute blend-paper h-auto ${position} ${className}`}
    />
  );
}

/** Small kalash with coconut & mango leaves, a symbol of auspicious beginnings. */
export function KalashIcon({ className = "w-8 h-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M24 6 C28 6 30 9 30 12 C30 14 27 15 24 15 C21 15 18 14 18 12 C18 9 20 6 24 6 Z" fill="#B5894B" fillOpacity="0.55" stroke="#8A6A2F" strokeWidth="1" />
      <path d="M16 16 C12 13 9 14 7 16 C10 18 13 18 16 16 Z M32 16 C36 13 39 14 41 16 C38 18 35 18 32 16 Z" fill="#4B6A36" fillOpacity="0.8" />
      <path d="M17 15 H31 L29 19 H19 Z" fill="#C59B27" />
      <path d="M19 19 C11 22 10 34 16 39 C19 41.5 29 41.5 32 39 C38 34 37 22 29 19 Z" fill="#F08A24" fillOpacity="0.28" stroke="#C59B27" strokeWidth="1.3" />
      <path d="M14 28 H34" stroke="#C59B27" strokeWidth="0.9" strokeDasharray="1.5 1.5" />
      <path d="M21 31 L24 26 L27 31 L24 34 Z" fill="#C59B27" fillOpacity="0.6" />
      <path d="M17 42 H31" stroke="#C59B27" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Full-width toran band. On mobile a single garland spans the screen; on desktop the
 * garland is repeated at a fixed tile width so it never grows oversized.
 */
export function ToranBand({ className = "" }: { className?: string }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none w-full overflow-hidden ${className}`}>
      <Toran className="block w-full h-auto lg:hidden" count={7} />
      <div className="hidden lg:flex justify-center">
        {Array.from({ length: 6 }).map((_, i) => (
          <Toran key={i} className="block w-[420px] shrink-0 h-auto" count={7} />
        ))}
      </div>
    </div>
  );
}

/**
 * Faint watermark motifs pressed into the paper, laid out down the whole page.
 * Positioned in % of the page height, so they spread naturally however long the page
 * is; mandalas bleed off the edges like a watermark on a larger sheet. Desktop adds a
 * second column of motifs in the wide side margins.
 */
const WATERMARKS: { top: string; side: "left" | "right"; kind: "mandala" | "paisley"; offset: string; size: string; rotate: number; desktopOnly?: boolean }[] = [
  { top: "2%", side: "right", kind: "mandala", offset: "-38%", size: "w-[78vw] max-w-[560px]", rotate: 0 },
  { top: "14%", side: "left", kind: "paisley", offset: "4%", size: "w-14 lg:w-24", rotate: -18 },
  { top: "22%", side: "left", kind: "mandala", offset: "-42%", size: "w-[82vw] max-w-[620px]", rotate: 12 },
  { top: "31%", side: "right", kind: "paisley", offset: "5%", size: "w-12 lg:w-20", rotate: 160 },
  { top: "42%", side: "right", kind: "mandala", offset: "-40%", size: "w-[76vw] max-w-[580px]", rotate: 24 },
  { top: "53%", side: "left", kind: "paisley", offset: "6%", size: "w-14 lg:w-24", rotate: 20 },
  { top: "62%", side: "left", kind: "mandala", offset: "-44%", size: "w-[80vw] max-w-[600px]", rotate: 6 },
  { top: "72%", side: "right", kind: "paisley", offset: "4%", size: "w-12 lg:w-20", rotate: 200 },
  { top: "82%", side: "right", kind: "mandala", offset: "-38%", size: "w-[78vw] max-w-[560px]", rotate: 18 },
  { top: "9%", side: "left", kind: "mandala", offset: "12%", size: "w-[300px]", rotate: 30, desktopOnly: true },
  { top: "37%", side: "right", kind: "paisley", offset: "14%", size: "w-28", rotate: 150, desktopOnly: true },
  { top: "48%", side: "left", kind: "mandala", offset: "13%", size: "w-[280px]", rotate: 45, desktopOnly: true },
  { top: "68%", side: "right", kind: "mandala", offset: "12%", size: "w-[300px]", rotate: 15, desktopOnly: true },
  { top: "88%", side: "left", kind: "paisley", offset: "14%", size: "w-28", rotate: -10, desktopOnly: true },
];

export function PaperWatermarks() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      {WATERMARKS.map((w, i) => (
        <div
          key={i}
          className={`absolute ${w.size} ${w.desktopOnly ? "hidden lg:block" : ""} ${w.kind === "mandala" ? "opacity-[0.055]" : "opacity-[0.11]"}`}
          style={{ top: w.top, [w.side]: w.offset, transform: `rotate(${w.rotate}deg)` }}
        >
          {w.kind === "mandala" ? (
            <MandalaWatermark className="h-auto w-full" />
          ) : (
            <PaisleyMotif className="h-auto w-full" />
          )}
        </div>
      ))}
    </div>
  );
}
