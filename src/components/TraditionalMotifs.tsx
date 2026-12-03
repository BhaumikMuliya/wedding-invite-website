"use client";

import React from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { RitualIconKey } from "@/src/data/weddingData";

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
          <stop offset="100%" stopColor="#E8A317" stopOpacity="0" />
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
      <circle cx="20" cy="101" r="1.8" fill="#E8A317" />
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
        <path d="M10 0 C22 42 30 85 52 128" stroke="#3B6345" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M20 28 C8 38 6 52 14 62 C24 52 26 38 20 28 Z" fill="#4E7356" fillOpacity="0.72" />
        <path d="M28 52 C42 46 54 52 58 64 C44 66 34 60 28 52 Z" fill="#5A7D5E" fillOpacity="0.68" />
        <path d="M35 80 C22 86 18 100 24 112 C36 104 40 90 35 80 Z" fill="#2D5037" fillOpacity="0.58" />
        <path d="M44 102 C56 98 68 106 70 118 C58 118 48 112 44 102 Z" fill="#4E7356" fillOpacity="0.65" />
        <circle cx="52" cy="128" r="3" fill="#F2C14E" fillOpacity="0.85" />
      </svg>

      {/* Top-Right White Floral + Yellow Blossom + Green Leaves */}
      <svg viewBox="0 0 160 160" fill="none" className="absolute -top-2 -right-2 w-32 sm:w-36 h-auto opacity-90">
        <path d="M150 8 C122 26 98 48 76 76" stroke="#3B6345" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M118 28 C102 18 86 22 78 32 C92 38 106 36 118 28 Z" fill="#4E7356" fillOpacity="0.7" />
        <path d="M128 54 C138 68 134 86 122 94 C116 78 118 64 128 54 Z" fill="#5A7D5E" fillOpacity="0.68" />
        <path d="M98 58 C84 64 76 78 80 90 C94 84 102 70 98 58 Z" fill="#2D5037" fillOpacity="0.52" />
        {/* White Rose / Gardenia */}
        <g transform="translate(124, 34)">
          <circle cx="0" cy="0" r="16" fill="#FFFFFF" fillOpacity="0.92" stroke="#C59B27" strokeOpacity="0.3" strokeWidth="0.9" />
          <circle cx="-6" cy="-4" r="9" fill="#FAF8F2" stroke="#C59B27" strokeOpacity="0.25" strokeWidth="0.7" />
          <circle cx="6" cy="4" r="9" fill="#FFFFFF" stroke="#C59B27" strokeOpacity="0.25" strokeWidth="0.7" />
          <circle cx="0" cy="0" r="4" fill="#F2C14E" fillOpacity="0.85" />
        </g>
        {/* Small Yellow Blossom */}
        <g transform="translate(92, 46)">
          <circle cx="0" cy="0" r="7" fill="#F2C14E" fillOpacity="0.85" stroke="#C59B27" strokeOpacity="0.45" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="2.5" fill="#E8A317" />
        </g>
      </svg>

      {/* Bottom-Left White Floral + Yellow Blossom */}
      <svg viewBox="0 0 150 150" fill="none" className="absolute -bottom-2 -left-2 w-28 sm:w-32 h-auto opacity-85">
        <path d="M10 140 C34 114 58 92 84 74" stroke="#3B6345" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M44 106 C38 88 46 72 58 66 C60 82 54 96 44 106 Z" fill="#4E7356" fillOpacity="0.65" />
        <path d="M56 122 C74 128 90 120 96 108 C80 106 66 112 56 122 Z" fill="#5A7D5E" fillOpacity="0.65" />
        <g transform="translate(32, 118)">
          <circle cx="0" cy="0" r="14" fill="#FFFFFF" fillOpacity="0.9" stroke="#C59B27" strokeOpacity="0.3" strokeWidth="0.9" />
          <circle cx="0" cy="0" r="3.5" fill="#F2C14E" />
        </g>
        <circle cx="64" cy="96" r="6" fill="#F2C14E" fillOpacity="0.82" />
      </svg>

      {/* Bottom-Right Green Leaves */}
      <svg viewBox="0 0 140 150" fill="none" className="absolute -bottom-2 -right-2 w-28 sm:w-32 h-auto opacity-80">
        <path d="M132 146 C116 108 102 72 80 38" stroke="#3B6345" strokeOpacity="0.5" strokeWidth="1.3" strokeLinecap="round" />
        <path d="M116 112 C128 100 130 84 122 74 C112 86 110 100 116 112 Z" fill="#4E7356" fillOpacity="0.7" />
        <path d="M104 88 C90 92 80 84 78 72 C92 72 100 78 104 88 Z" fill="#5A7D5E" fillOpacity="0.65" />
        <path d="M92 60 C104 54 108 40 102 30 C90 38 86 50 92 60 Z" fill="#2D5037" fillOpacity="0.55" />
        <circle cx="80" cy="38" r="3" fill="#F2C14E" fillOpacity="0.85" />
      </svg>
    </div>
  );
}

/**
 * Thin botanical green-to-gold-to-yellow scroll-progress thread fixed at the top of the viewport.
 */
export function ScrollProgressThread() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 z-50 h-[3px] bg-[#2D5037]/10 pointer-events-none"
    >
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-full w-full bg-gradient-to-r from-[#2D5037] via-[#C59B27] to-[#E8A317] shadow-[0_0_8px_rgba(232,163,23,0.55)]"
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
          <stop offset="0%" stopColor="#9FB3A2" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#D7DFD2" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="palaceWall" x1="0" y1="80" x2="0" y2="175" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#EFE9D8" stopOpacity="0.88" />
        </linearGradient>
        <linearGradient id="domeGold" x1="0" y1="45" x2="0" y2="95" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F2C14E" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#C59B27" stopOpacity="0.82" />
        </linearGradient>
        <linearGradient id="waterGrad" x1="0" y1="175" x2="0" y2="230" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#C7D5CA" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#FAF8F2" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Soft distant Aravalli / heritage hills */}
      <path
        d="M0 138 Q75 78 155 118 T305 102 T445 120 L520 96 L520 175 L0 175 Z"
        fill="url(#hillGrad)"
      />
      <path
        d="M0 150 Q110 108 210 132 T410 118 L520 135 L520 175 L0 175 Z"
        fill="#8CA692"
        fillOpacity="0.16"
      />

      {/* Side lush green foliage clusters */}
      <g fill="#4E7356" fillOpacity="0.52">
        <ellipse cx="42" cy="145" rx="34" ry="24" />
        <ellipse cx="82" cy="152" rx="28" ry="18" />
        <ellipse cx="478" cy="146" rx="36" ry="23" />
        <ellipse cx="436" cy="154" rx="26" ry="17" />
      </g>
      <g fill="#2D5037" fillOpacity="0.35">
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
          fill="#2D5037"
          fillOpacity="0.14"
        />
      ))}

      {/* Left & Right Chhatri Pavilions */}
      {[155, 365].map((cx) => (
        <g key={cx}>
          <rect x={cx - 18} y="122" width="36" height="53" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.45" strokeWidth="0.9" />
          <path d={`M${cx - 15} 122 Q${cx} 96 ${cx + 15} 122 Z`} fill="url(#domeGold)" />
          <line x1={cx} y1="92" x2={cx} y2="103" stroke="#C59B27" strokeWidth="1.2" />
          <path d={`M${cx - 8} 175 V146 Q${cx} 136 ${cx + 8} 146 V175 Z`} fill="#2D5037" fillOpacity="0.18" />
        </g>
      ))}

      {/* Grand Central Royal Palace / Mandap */}
      <rect x="190" y="108" width="140" height="67" fill="url(#palaceWall)" stroke="#C59B27" strokeOpacity="0.5" strokeWidth="1" />
      {/* Upper terrace & balustrade */}
      <rect x="206" y="96" width="108" height="12" fill="#FFFFFF" fillOpacity="0.9" stroke="#C59B27" strokeOpacity="0.4" strokeWidth="0.8" />

      {/* Central Grand Golden Dome */}
      <path d="M230 96 C230 62 260 52 260 52 C260 52 290 62 290 96 Z" fill="url(#domeGold)" />
      <line x1="260" y1="38" x2="260" y2="53" stroke="#C59B27" strokeWidth="1.5" />
      <circle cx="260" cy="44" r="2.2" fill="#E8A317" />

      {/* Flanking smaller domes */}
      <path d="M204 96 C204 78 218 73 218 73 C218 73 232 78 232 96 Z" fill="url(#domeGold)" fillOpacity="0.88" />
      <path d="M288 96 C288 78 302 73 302 73 C302 73 316 78 316 96 Z" fill="url(#domeGold)" fillOpacity="0.88" />

      {/* Central Cusped Archway */}
      <path
        d="M242 175 V136 Q260 116 278 136 V175 Z"
        fill="#2D5037"
        fillOpacity="0.16"
        stroke="#C59B27"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      {[204, 222, 288, 306].map((x) => (
        <path
          key={x}
          d={`M${x} 175 V142 Q${x + 6} 134 ${x + 12} 142 V175 Z`}
          fill="#2D5037"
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
          <path d="M0 0 C-7 -9 -3 -18 0 -22 C3 -18 7 -9 0 0 Z" fill="#3B6345" fillOpacity="0.7" transform="rotate(-28)" />
          <path d="M0 0 C-7 -9 -3 -18 0 -22 C3 -18 7 -9 0 0 Z" fill="#5A7D5E" fillOpacity="0.7" transform="rotate(26)" />
          <circle cx="-6" cy="-6" r="5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.8" />
          <circle cx="7" cy="-5" r="4.5" fill="#F2C14E" stroke="#C59B27" strokeWidth="0.8" />
          <circle cx="0" cy="-11" r="4" fill="#E8A317" />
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
        <path d="M135 22 C122 14 114 14 106 20 C115 24 124 25 135 22 Z" fill="#4E7356" fillOpacity="0.72" />
        <path d="M185 22 C198 14 206 14 214 20 C205 24 196 25 185 22 Z" fill="#4E7356" fillOpacity="0.72" />
        <path d="M148 22 C138 30 128 31 120 26 C128 21 138 20 148 22 Z" fill="#2D5037" fillOpacity="0.55" />
        <path d="M172 22 C182 30 192 31 200 26 C192 21 182 20 172 22 Z" fill="#2D5037" fillOpacity="0.55" />

        {/* Flanking white jasmine buds */}
        <circle cx="141" cy="22" r="4.5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.9" />
        <circle cx="179" cy="22" r="4.5" fill="#FFFFFF" stroke="#C59B27" strokeWidth="0.9" />

        {/* Center yellow marigold blossom */}
        <circle cx="160" cy="22" r="7" fill="#F2C14E" stroke="#C59B27" strokeWidth="1" />
        <circle cx="160" cy="22" r="2.8" fill="#E8A317" />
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
      <path d="M18 30 C18 20 18 14 18 8" stroke="#2D5037" strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M18 22 C12 20 9 15 10 11 C14 12 17 16 18 22 Z" fill="#4E7356" fillOpacity="0.65" />
      <path d="M18 19 C24 17 27 12 26 8 C22 9 19 13 18 19 Z" fill="#4E7356" fillOpacity="0.65" />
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
      <path d="M32 19V24" stroke="#E8A317" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 21C15 21 12 27 14 33C15.5 37 19.5 37.5 22 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M42 21C49 21 52 27 50 33C48.5 37 44.5 37.5 42 35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="27" cy="26.5" r="1.2" fill="currentColor" />
      <circle cx="37" cy="26.5" r="1.2" fill="currentColor" />
      <path d="M32 28C32 34 32 38 35.5 41C38.5 43.5 42 41.5 41 38.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M22 39C21 46 25.5 51 32 51C38.5 51 43 46 42 39" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M19 54C23 52 27.5 53.5 32 56C36.5 53.5 41 52 45 54" stroke="#2D5037" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function MandalaDivider({ className = "" }: { className?: string }) {
  const { scrollYProgress } = useScroll();
  const scrollRotate = useTransform(scrollYProgress, [0, 1], [0, 90]);

  return (
    <div
      aria-hidden="true"
      className={`flex items-center justify-center gap-4 py-4 ${className}`}
    >
      <div className="h-px flex-1 max-w-[96px] bg-gradient-to-r from-transparent to-[#2D5037]/30" />
      <motion.div style={{ rotate: scrollRotate }} className="relative">
        <svg
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 text-[#2D5037] animate-mandala-slow"
        >
          <circle cx="32" cy="32" r="24" stroke="#C59B27" strokeWidth="1" strokeDasharray="2 3" />
          <circle cx="32" cy="32" r="14" stroke="#2D5037" strokeWidth="1" strokeOpacity="0.45" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <g key={angle} transform={`rotate(${angle} 32 32)`}>
              <path
                d="M32 6C35 12 35 17 32 20C29 17 29 12 32 6Z"
                stroke="#2D5037"
                strokeWidth="1"
                fill={angle % 90 === 0 ? "#E8A317" : "#5A7D5E"}
                fillOpacity="0.28"
              />
            </g>
          ))}
          <circle cx="32" cy="32" r="4" fill="#E8A317" stroke="#2D5037" strokeWidth="1.2" />
        </svg>
      </motion.div>
      <div className="h-px flex-1 max-w-[96px] bg-gradient-to-l from-transparent to-[#2D5037]/30" />
    </div>
  );
}

/**
 * Custom minimalist ritual SVG icons for the 8 Gujarati wedding ceremonies.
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
            fill="#E8A317"
            fillOpacity="0.22"
          />
          <path d="M16 40H32" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="24" cy="15" r="4" stroke="#E8A317" strokeWidth="1.5" />
          <path
            d="M24 8V10M24 20V22M17 15H19M29 15H31M19 10L20.5 11.5M27.5 18.5L29 20M29 10L27.5 11.5M20.5 18.5L19 20"
            stroke="#E8A317"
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
            fill="#E8A317"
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
            fill="#E8A317"
            fillOpacity="0.16"
          />
          <circle cx="24" cy="15" r="3.5" stroke="currentColor" strokeWidth="1.4" />
          <path d="M18 18C15 15 13 13 12 11M30 18C33 15 35 13 36 11M24 11V7" stroke="#2D5037" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M21 31H27M24 28V34" stroke="#E8A317" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case "lunch":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="25" r="15" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="24" cy="25" r="11" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2" />
          <circle cx="19" cy="20" r="2.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="29" cy="20" r="2.8" stroke="currentColor" strokeWidth="1.3" />
          <circle cx="24" cy="29" r="3.5" fill="#E8A317" fillOpacity="0.3" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "baarat":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <ellipse cx="14" cy="25" rx="4" ry="9" stroke="currentColor" strokeWidth="1.6" />
          <ellipse cx="34" cy="25" rx="4" ry="9" stroke="currentColor" strokeWidth="1.6" />
          <path d="M14 16H34M14 34H34" stroke="currentColor" strokeWidth="1.6" />
          <path d="M18 17L24 33L30 17" stroke="#C59B27" strokeWidth="1.3" strokeLinejoin="round" />
          <path d="M20 11L17 7M28 11L31 7" stroke="#E8A317" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "hastmelap":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="19" cy="24" r="9" stroke="currentColor" strokeWidth="1.6" />
          <circle cx="29" cy="24" r="9" stroke="#E8A317" strokeWidth="1.6" />
          <path d="M24 14L26 11L24 8L22 11L24 14Z" fill="#E8A317" stroke="currentColor" strokeWidth="1.1" />
          <path d="M24 34V40" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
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
            fill="#E8A317"
            fillOpacity="0.45"
            stroke="#E8A317"
            strokeWidth="1.4"
          />
          <circle cx="14" cy="14" r="1.2" fill="currentColor" />
          <circle cx="35" cy="16" r="1.2" fill="currentColor" />
          <circle cx="31" cy="10" r="1" fill="#E8A317" />
        </svg>
      );
  }
}
