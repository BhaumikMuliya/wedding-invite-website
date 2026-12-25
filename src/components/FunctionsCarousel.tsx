"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useAnimationControls, type PanInfo } from "framer-motion";
import { Hand, Moon, RotateCcw, Sun, SunMedium, Sunset, UtensilsCrossed } from "lucide-react";
import { weddingData, type TimeOfDay, type WeddingFunction } from "@/src/data/weddingData";
import { MandalaDivider, RitualIcon, PaisleyMotif } from "@/src/components/TraditionalMotifs";

/* ------------------------------------------------------------------------------------------
 * Time-of-day themes: each card's sky matches when the ceremony happens.
 * ---------------------------------------------------------------------------------------- */

interface SkyTheme {
  label: string;
  Icon: typeof Sun;
  background: string;
  paperOpacity: number;
  title: string;
  body: string;
  muted: string;
  gold: string;
  archFill: string;
  frame: string;
}

const THEMES: Record<TimeOfDay, SkyTheme> = {
  morning: {
    label: "Morning",
    Icon: Sun,
    background: "linear-gradient(180deg, #FFE2B3 0%, #FFEFD3 26%, #FCF5E6 52%, #FBF9F3 100%)",
    paperOpacity: 0.55,
    title: "#7A1F4B",
    body: "#86566A",
    muted: "#86566A",
    gold: "#B5730A",
    archFill: "rgba(250, 248, 242, 0.85)",
    frame: "rgba(197, 155, 39, 0.45)",
  },
  afternoon: {
    label: "Afternoon",
    Icon: SunMedium,
    background: "linear-gradient(180deg, #CFE5F0 0%, #E4F0F1 24%, #F7F3E9 52%, #FBF8F2 100%)",
    paperOpacity: 0.5,
    title: "#7A1F4B",
    body: "#86566A",
    muted: "#86566A",
    gold: "#B5730A",
    archFill: "rgba(255, 252, 245, 0.85)",
    frame: "rgba(197, 155, 39, 0.45)",
  },
  evening: {
    label: "Evening",
    Icon: Sunset,
    background: "linear-gradient(180deg, #F0A57A 0%, #F6C39A 20%, #FADFC4 42%, #FCF1E4 66%, #FBF7F0 100%)",
    paperOpacity: 0.5,
    title: "#7A1F4B",
    body: "#5E5A45",
    muted: "#6B5A45",
    gold: "#A8561C",
    archFill: "rgba(252, 243, 232, 0.85)",
    frame: "rgba(168, 86, 28, 0.35)",
  },
  night: {
    label: "Night",
    Icon: Moon,
    background: "linear-gradient(180deg, #1C1030 0%, #2A143F 34%, #3A1847 64%, #4A1D45 100%)",
    paperOpacity: 0.12,
    title: "#F7EED6",
    body: "#D8D2BE",
    muted: "#BFC6B8",
    gold: "#F2C14E",
    archFill: "rgba(255, 255, 255, 0.07)",
    frame: "rgba(242, 193, 78, 0.4)",
  },
};

/** One-decimal rounding: server and client then render identical numbers (no hydration mismatch). */
const round1 = (n: number) => Math.round(n * 10) / 10;

/** Deterministic star field for the night card (identical on server and client). */
const STARS = Array.from({ length: 34 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin((i + 1) * 9301 + n * 49297) * 233280;
    return Math.round((x - Math.floor(x)) * 1000) / 1000;
  };
  return { x: Math.round(r(1) * 300 + 10), y: Math.round(r(2) * 250 + 10), r: round1(0.5 + r(3) * 1.1), o: round1(0.35 + r(4) * 0.6) };
});

/** Sunrise rays fanning out behind the ceremony icon. */
const SUN_RAYS = Array.from({ length: 16 }, (_, i) => {
  const a = (Math.PI * (i + 0.5)) / 16 + Math.PI;
  return {
    x1: round1(160 + Math.cos(a) * 62),
    y1: round1(92 + Math.sin(a) * 62),
    x2: round1(160 + Math.cos(a) * 120),
    y2: round1(92 + Math.sin(a) * 120),
  };
});

/** The sky painted behind a card: sunrise, a clear midday sky, sunset, or a starry night with a full moon. */
function CardSky({ timeOfDay }: { timeOfDay: TimeOfDay }) {
  if (timeOfDay === "morning") {
    return (
      <svg aria-hidden="true" viewBox="0 0 320 480" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="sky-morning-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFF4D6" />
            <stop offset="55%" stopColor="#FFD27A" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#FFC15A" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Rising sun glowing behind the ceremony icon */}
        <circle cx="160" cy="92" r="88" fill="url(#sky-morning-sun)" opacity="0.75" />
        <g stroke="#F08A24" strokeOpacity="0.22" strokeWidth="1.2">
          {SUN_RAYS.map((r, i) => (
            <line key={i} x1={r.x1} y1={r.y1} x2={r.x2} y2={r.y2} />
          ))}
        </g>
        {/* Soft morning clouds */}
        <g fill="#FFFFFF" opacity="0.7">
          <ellipse cx="62" cy="150" rx="40" ry="9" />
          <ellipse cx="80" cy="143" rx="22" ry="9" />
          <ellipse cx="258" cy="128" rx="36" ry="8" />
          <ellipse cx="244" cy="122" rx="18" ry="8" />
        </g>
      </svg>
    );
  }
  if (timeOfDay === "afternoon") {
    return (
      <svg aria-hidden="true" viewBox="0 0 320 480" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="sky-noon-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFFBE8" />
            <stop offset="45%" stopColor="#FFE9A6" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#FFE9A6" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* High midday sun, up in the corner of the arch */}
        <circle cx="236" cy="62" r="62" fill="url(#sky-noon-sun)" opacity="0.9" />
        <circle cx="236" cy="62" r="15" fill="#FFF3C4" opacity="0.95" />
        {/* Light, drifting clouds */}
        <g fill="#FFFFFF" opacity="0.8">
          <ellipse cx="70" cy="118" rx="42" ry="9" />
          <ellipse cx="88" cy="110" rx="22" ry="10" />
          <ellipse cx="262" cy="150" rx="34" ry="8" />
          <ellipse cx="250" cy="144" rx="17" ry="8" />
        </g>
      </svg>
    );
  }
  if (timeOfDay === "evening") {
    return (
      <svg aria-hidden="true" viewBox="0 0 320 480" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id="sky-evening-sun" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFE3B0" />
            <stop offset="50%" stopColor="#F59A5B" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#F08A4B" stopOpacity="0" />
          </radialGradient>
        </defs>
        {/* Setting sun, low on a soft horizon */}
        <circle cx="160" cy="150" r="96" fill="url(#sky-evening-sun)" opacity="0.7" />
        <path d="M0 168 C60 160 110 172 160 166 C215 160 262 170 320 164" stroke="#C8763E" strokeOpacity="0.25" strokeWidth="1.2" fill="none" />
        {/* Birds heading home */}
        <g stroke="#7A4A2A" strokeOpacity="0.45" strokeWidth="1.3" strokeLinecap="round" fill="none">
          <path d="M48 58 q6 -6 12 0 q6 -6 12 0" />
          <path d="M78 76 q4 -4 8 0 q4 -4 8 0" />
          <path d="M244 50 q5 -5 10 0 q5 -5 10 0" />
          <path d="M268 70 q4 -4 8 0 q4 -4 8 0" />
        </g>
      </svg>
    );
  }
  return (
    <svg aria-hidden="true" viewBox="0 0 320 480" preserveAspectRatio="xMidYMin slice" className="absolute inset-0 h-full w-full">
      {STARS.map((s, i) => (
        <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#FFF6DA" opacity={s.o} />
      ))}
      {/* Full moon with a soft double halo and faint maria */}
      <circle cx="248" cy="70" r="46" fill="#F2D27A" opacity="0.07" />
      <circle cx="248" cy="70" r="32" fill="#F7E3A6" opacity="0.12" />
      <circle cx="248" cy="70" r="22" fill="#FBEBBE" />
      <g fill="#E6CC8A" opacity="0.55">
        <circle cx="241" cy="63" r="5" />
        <circle cx="255" cy="74" r="3.6" />
        <circle cx="244" cy="79" r="2.6" />
        <circle cx="256" cy="61" r="2" />
      </g>
    </svg>
  );
}

/* ------------------------------------------------------------------------------------------
 * A single ceremony card: jharokha (arched window) top, double gold frame, themed sky.
 * ---------------------------------------------------------------------------------------- */

function CeremonyCard({ fn, index, total }: { fn: WeddingFunction; index: number; total: number }) {
  const theme = THEMES[fn.timeOfDay];
  const { Icon } = theme;
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#C59B27]/60 shadow-[0_18px_40px_-18px_rgba(122, 31, 75,0.45)]"
      style={{ background: theme.background }}
    >
      <CardSky timeOfDay={fn.timeOfDay} />
      {/* Paper grain over the sky */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 mix-blend-multiply"
        style={{
          opacity: theme.paperOpacity,
          backgroundImage: "url('/images/paper-texture.jpg')",
          backgroundSize: "180% auto",
          backgroundPosition: "center",
        }}
      />

      {/* Inner gold frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-t-[130px] rounded-b-xl border" style={{ borderColor: theme.frame }} />

      {/* Corner paisleys */}
      <PaisleyMotif color={theme.gold} className="pointer-events-none absolute bottom-3 left-3 w-8 h-10 opacity-30 rotate-[200deg]" />
      <PaisleyMotif color={theme.gold} className="pointer-events-none absolute bottom-3 right-3 w-8 h-10 opacity-30 -scale-x-100 rotate-[160deg]" />

      <div className="relative flex h-full flex-col items-center px-7 pt-12 pb-8 text-center">
        {/* Ceremony icon in a small arch */}
        <div
          className="flex h-16 w-14 items-center justify-center rounded-t-full border backdrop-blur-[1px]"
          style={{ borderColor: theme.frame, background: theme.archFill, color: theme.title }}
        >
          <RitualIcon icon={fn.icon} className="w-9 h-9" />
        </div>

        <p
          className="mt-4 flex items-center gap-1.5 text-[10px] uppercase tracking-[0.28em] font-semibold"
          style={{ color: theme.gold }}
        >
          <span>
            {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")}
          </span>
          <span aria-hidden="true">·</span>
          <Icon className="h-3 w-3" aria-hidden="true" />
          <span>{theme.label}</span>
        </p>

        <h3
          className="mt-2 text-balance font-display text-[clamp(19px,5.8vw,23px)] font-semibold uppercase tracking-[0.08em] leading-snug"
          style={{ color: theme.title }}
        >
          {fn.name}
        </h3>

        <div className="mt-3 flex items-center gap-2" aria-hidden="true">
          <span className="h-px w-6" style={{ background: theme.frame }} />
          <span className="h-1.5 w-1.5 rotate-45" style={{ background: theme.gold }} />
          <span className="h-px w-6" style={{ background: theme.frame }} />
        </div>

        <p className="mt-3 font-display text-lg tracking-[0.14em]" style={{ color: theme.title }}>
          {fn.time}
        </p>

        <p className="mt-4 text-balance font-serif italic text-[17px] leading-relaxed" style={{ color: theme.body }}>
          {fn.description}
        </p>

        <div className="mt-auto flex flex-col items-center pt-4">
          {fn.meal && (
            <p
              className="mb-3 inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-1.5 font-display text-[11px] font-semibold uppercase tracking-[0.16em]"
              style={{ color: theme.title, borderColor: theme.frame, background: theme.archFill }}
            >
              <UtensilsCrossed className="h-3.5 w-3.5 shrink-0" style={{ color: theme.gold }} aria-hidden="true" />
              {fn.meal}
            </p>
          )}
          <p className="text-balance font-flourish text-2xl leading-tight" style={{ color: theme.gold }}>
            {fn.vibe}
          </p>
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------------------------------
 * The deck: drag (or tap) the top card away to reveal the next; restack when empty.
 * ---------------------------------------------------------------------------------------- */

type Flight = { x: number; y: number; rotate: number };

const VISIBLE_BEHIND = 3;
const DISCARD_DISTANCE = 90;
const DISCARD_SPEED = 650;
const RESTACK_STEP_MS = 230;

/** Where a discarded card flies: off the edge of the screen, in the direction it was thrown. */
function flightTowards(dx: number, dy: number): Flight {
  let len = Math.hypot(dx, dy);
  if (len < 1) {
    dx = -1;
    dy = -0.2;
    len = Math.hypot(dx, dy);
  }
  const nx = dx / len;
  const ny = dy / len;
  const distance = Math.hypot(window.innerWidth, window.innerHeight) * 1.1;
  return { x: nx * distance, y: ny * distance, rotate: nx * 42 + ny * 8 };
}

function DeckCard({
  fn,
  index,
  total,
  depth,
  flight,
  dealt,
  dealing,
  onDiscard,
}: {
  fn: WeddingFunction;
  index: number;
  total: number;
  /** Position in the pile (0 = top), or null once discarded */
  depth: number | null;
  flight: Flight | null;
  dealt: boolean;
  dealing: boolean;
  onDiscard: (index: number, dx: number, dy: number) => void;
}) {
  const controls = useAnimationControls();
  const isTop = depth === 0;
  // A drag must never also count as a tap (that would throw the card the wrong way).
  const draggedRef = useRef(false);
  const tiltSide = index % 2 ? 1 : -1;

  // Where this card should rest right now.
  const target = useMemo(() => {
    if (!dealt) return { x: 0, y: 160, rotate: tiltSide * 14, scale: 0.9, opacity: 0 };
    if (depth === null && flight) return { x: flight.x, y: flight.y, rotate: flight.rotate, scale: 1, opacity: 0 };
    const d = Math.min(depth ?? 0, VISIBLE_BEHIND);
    return {
      x: 0,
      y: d * 12,
      rotate: d === 0 ? 0 : tiltSide * (1.5 + d * 1.2),
      scale: 1 - d * 0.04,
      opacity: (depth ?? 0) > VISIBLE_BEHIND ? 0 : 1,
    };
  }, [dealt, depth, flight, tiltSide]);

  useEffect(() => {
    const flying = depth === null;
    const transition = flying
      ? // Thrown: glide off-screen, then hide so it never lingers over other sections.
        { duration: 0.65, ease: [0.25, 0.6, 0.3, 1] as const, opacity: { delay: 0.5, duration: 0.15 } }
      : dealing
        ? { duration: 0.9, delay: (VISIBLE_BEHIND - Math.min(depth, VISIBLE_BEHIND)) * 0.14, ease: [0.22, 1, 0.36, 1] as const }
        : { type: "spring" as const, stiffness: 210, damping: 26, opacity: { duration: 0.2 } };
    controls.start({ ...target, transition });
  }, [controls, target, depth, dealing]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    // Clear the flag after any tap event from this same gesture has been ignored.
    setTimeout(() => (draggedRef.current = false), 0);
    const { x: ox, y: oy } = info.offset;
    const { x: vx, y: vy } = info.velocity;
    if (Math.hypot(ox, oy) > DISCARD_DISTANCE || Math.hypot(vx, vy) > DISCARD_SPEED) {
      onDiscard(index, ox + vx * 0.15, oy + vy * 0.15);
    } else {
      controls.start({ x: 0, y: 0, rotate: 0, transition: { type: "spring", stiffness: 420, damping: 32 } });
    }
  };

  // Tapping sends cards alternately to the left and right, slightly upward.
  const tapDiscard = () => {
    if (draggedRef.current) return;
    onDiscard(index, tiltSide, -0.25);
  };

  return (
    <motion.div
      initial={false}
      animate={controls}
      drag={isTop}
      dragMomentum={false}
      dragElastic={1}
      onDragStart={() => (draggedRef.current = true)}
      onDragEnd={isTop ? handleDragEnd : undefined}
      onTap={isTop ? tapDiscard : undefined}
      whileDrag={{ scale: 1.03, cursor: "grabbing" }}
      onKeyDown={
        isTop
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onDiscard(index, tiltSide, -0.25);
              }
            }
          : undefined
      }
      role={isTop ? "button" : undefined}
      tabIndex={isTop ? 0 : -1}
      aria-label={isTop ? `${fn.name}, ${fn.time}${fn.meal ? `. ${fn.meal}` : ""}. Press Enter to see the next ceremony.` : undefined}
      aria-hidden={!isTop}
      style={{
        zIndex: depth === null ? 60 + index : 50 - depth,
        transformOrigin: "50% 100%",
      }}
      className={`absolute inset-0 select-none ${
        isTop ? "cursor-grab touch-pan-y focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C59B27]" : "pointer-events-none"
      }`}
    >
      <CeremonyCard fn={fn} index={index} total={total} />
    </motion.div>
  );
}

export function FunctionsCarousel() {
  const functions = weddingData.functions;
  const total = functions.length;

  /** How many cards have been discarded: card `top` is the one on top of the pile. */
  const [top, setTop] = useState(0);
  const [flights, setFlights] = useState<(Flight | null)[]>(() => functions.map(() => null));
  const [restacking, setRestacking] = useState(false);
  // Cards are "dealt" onto the table the first time the deck scrolls into view.
  const [dealt, setDealt] = useState(false);
  const [dealing, setDealing] = useState(false);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  // Source of truth for "which card is on top", updated synchronously so one gesture can
  // never discard two cards (state updates land a render later).
  const topRef = useRef(0);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const discard = useCallback(
    (index: number, dx: number, dy: number) => {
      if (index !== topRef.current || restacking) return;
      topRef.current = index + 1;
      const flight = flightTowards(dx, dy);
      setFlights((f) => f.map((v, i) => (i === index ? flight : v)));
      setTop(index + 1);
    },
    [restacking],
  );

  /** Gather the deck back one card at a time, last card first, so the first ceremony ends on top. */
  const restack = () => {
    if (restacking) return;
    setRestacking(true);
    for (let k = total - 1; k >= 0; k--) {
      const step = total - 1 - k;
      timers.current.push(
        setTimeout(() => {
          topRef.current = k;
          setTop(k);
        }, step * RESTACK_STEP_MS),
      );
    }
    timers.current.push(
      setTimeout(() => {
        setFlights(functions.map(() => null));
        setRestacking(false);
      }, total * RESTACK_STEP_MS + 500),
    );
  };

  const empty = top >= total;

  return (
    // overflow-x-clip (not hidden) so thrown cards can fly over the page vertically
    <section id="functions" className="relative py-12 px-6 sm:px-8 overflow-x-clip">
      <MandalaDivider className="mb-8" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-flourish text-3xl text-[#C59B27] leading-none">{weddingData.functionsHeading.eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.16em] text-[#7A1F4B]">
          {weddingData.functionsHeading.title}
        </h2>
        <p className="mt-2 mx-auto max-w-xs text-balance font-serif italic text-base text-[#86566A]">
          {weddingData.functionsHeading.subtitle}
        </p>
      </motion.div>

      {/* The deck */}
      <motion.div
        viewport={{ once: true, amount: 0.3 }}
        onViewportEnter={() => {
          if (dealt) return;
          setDealt(true);
          setDealing(true);
          timers.current.push(setTimeout(() => setDealing(false), 1500));
        }}
        className="relative mx-auto mt-12 h-[480px] w-full max-w-[330px]"
        role="region"
        aria-roledescription="card deck"
        aria-label="Wedding ceremonies"
      >
        {/* Empty-table placeholder, revealed once every card has been thrown aside */}
        <div
          className={`absolute inset-0 flex flex-col items-center justify-center rounded-t-[140px] rounded-b-2xl border border-dashed border-[#C59B27]/50 px-8 text-center transition-opacity duration-500 ${
            empty && !restacking ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          <p className="font-flourish text-3xl leading-tight text-[#C59B27]">That&apos;s every ceremony</p>
          <p className="mt-2 text-balance font-serif italic text-lg text-[#86566A]">Gather the cards to see them again</p>
          <button
            type="button"
            onClick={restack}
            tabIndex={empty && !restacking ? 0 : -1}
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#7A1F4B] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FDF5F3] shadow-[0_8px_20px_-6px_rgba(122, 31, 75,0.45)] transition-colors hover:bg-[#561236] cursor-pointer"
          >
            <RotateCcw className="h-4 w-4 text-[#F2C14E]" />
            Restack the cards
          </button>
        </div>

        {functions.map((fn, i) => (
          <DeckCard
            key={fn.id}
            fn={fn}
            index={i}
            total={total}
            depth={i >= top ? i - top : null}
            flight={flights[i]}
            dealt={dealt}
            dealing={dealing}
            onDiscard={discard}
          />
        ))}
      </motion.div>

      {/* Progress + hint */}
      <div className="mt-14 flex items-center justify-center gap-1.5" aria-live="polite">
        <span className="sr-only">
          {empty ? "All ceremonies seen" : `Ceremony ${top + 1} of ${total}: ${functions[top].name}`}
        </span>
        {functions.map((fn, i) => (
          <span
            key={fn.id}
            aria-hidden="true"
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === top ? "w-6 bg-[#C59B27]" : i < top ? "w-1.5 bg-[#C59B27]/45" : "w-1.5 bg-[#7A1F4B]/25"
            }`}
          />
        ))}
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#86566A]/80">
        <motion.span animate={{ x: [-4, 4, -4] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Hand className="w-3.5 h-3.5" />
        </motion.span>
        {empty ? "Restack to view again" : "Drag or tap a card"}
      </p>
    </section>
  );
}
