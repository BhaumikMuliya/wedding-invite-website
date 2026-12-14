"use client";

import React, { useState } from "react";
import { motion, AnimatePresence, type PanInfo } from "framer-motion";
import { ChevronLeft, ChevronRight, Hand } from "lucide-react";
import { weddingData, type WeddingFunction } from "@/src/data/weddingData";
import { MandalaDivider, RitualIcon, PaisleyMotif } from "@/src/components/TraditionalMotifs";

const SWIPE_THRESHOLD = 70;
const VISIBLE_BEHIND = 3;

const ACCENTS: Record<WeddingFunction["accentColor"], string> = {
  crimson: "#2D5037",
  gold: "#C59B27",
  marigold: "#E8A317",
};

/** A single invitation card with a jharokha (arched window) top and gold double border. */
function CeremonyCard({ fn, index, total }: { fn: WeddingFunction; index: number; total: number }) {
  const accent = ACCENTS[fn.accentColor];
  return (
    <div
      className="relative h-full w-full overflow-hidden rounded-t-[140px] rounded-b-2xl border border-[#C59B27]/60 bg-[#FBF9F3] shadow-[0_18px_40px_-18px_rgba(45,80,55,0.45)]"
      style={{ backgroundImage: "url('/images/paper-texture.jpg')", backgroundSize: "180% auto", backgroundPosition: "center" }}
    >
      {/* Inner gold frame */}
      <div className="pointer-events-none absolute inset-2.5 rounded-t-[130px] rounded-b-xl border border-[#C59B27]/45" />
      <div className="pointer-events-none absolute inset-4 rounded-t-[122px] rounded-b-lg border border-dashed border-[#2D5037]/15" />

      {/* Corner paisleys */}
      <PaisleyMotif className="pointer-events-none absolute bottom-3 left-3 w-8 h-10 opacity-30 rotate-[200deg]" />
      <PaisleyMotif className="pointer-events-none absolute bottom-3 right-3 w-8 h-10 opacity-30 -scale-x-100 rotate-[160deg]" />

      <div className="relative flex h-full flex-col items-center px-7 pt-12 pb-8 text-center">
        {/* Icon in a small arch */}
        <div
          className="flex h-16 w-14 items-center justify-center rounded-t-full border bg-[#FAF8F2]/80 text-[#2D5037]"
          style={{ borderColor: `${accent}99` }}
        >
          <RitualIcon icon={fn.icon} className="w-9 h-9" />
        </div>

        <p className="mt-4 text-[10px] uppercase tracking-[0.28em] text-[#C59B27] font-semibold">
          {String(index + 1).padStart(2, "0")} of {String(total).padStart(2, "0")} · {fn.dayLabel}
        </p>

        <h3 className="mt-2 font-display text-[22px] sm:text-2xl font-semibold uppercase tracking-[0.08em] text-[#2D5037] leading-snug">
          {fn.name}
        </h3>

        <div className="mt-3 flex items-center gap-2">
          <span className="h-px w-6 bg-[#C59B27]/60" />
          <span className="h-1.5 w-1.5 rotate-45 bg-[#E8A317]" />
          <span className="h-px w-6 bg-[#C59B27]/60" />
        </div>

        <p className="mt-3 font-display text-sm tracking-[0.12em] text-[#2B3A2E]">{fn.time}</p>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-[#586F5D] font-medium">{fn.date}</p>

        <p className="mt-4 font-serif italic text-[17px] leading-relaxed text-[#586F5D]">{fn.description}</p>

        <div className="mt-auto pt-4 space-y-1">
          <p className="font-flourish text-2xl leading-none" style={{ color: accent }}>
            {fn.vibe}
          </p>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#586F5D]/90">
            Attire · {fn.dressCode}
          </p>
        </div>
      </div>
    </div>
  );
}

export function FunctionsCarousel() {
  const functions = weddingData.functions;
  const total = functions.length;
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  // Cards are "dealt" onto the table the first time the stack scrolls into view.
  const [dealt, setDealt] = useState(false);
  const [dealing, setDealing] = useState(false);

  const go = (dir: 1 | -1) => {
    setDirection(dir);
    setActive((i) => (i + dir + total) % total);
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.x < -SWIPE_THRESHOLD || info.velocity.x < -500) go(1);
    else if (info.offset.x > SWIPE_THRESHOLD || info.velocity.x > 500) go(-1);
  };

  // Cards currently in the stack: the active one on top, the next few peeking behind.
  const stack = Array.from({ length: VISIBLE_BEHIND + 1 }, (_, depth) => ({
    depth,
    index: (active + depth) % total,
  })).reverse();

  return (
    <section id="functions" className="relative py-12 px-6 sm:px-8 overflow-hidden">
      <MandalaDivider className="mb-8" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="font-flourish text-3xl text-[#C59B27] leading-none">{weddingData.functionsHeading.eyebrow}</p>
        <h2 className="mt-2 font-display text-2xl sm:text-[28px] font-semibold uppercase tracking-[0.16em] text-[#2D5037]">
          {weddingData.functionsHeading.title}
        </h2>
        <p className="mt-2 mx-auto max-w-xs font-serif italic text-base text-[#586F5D]">
          {weddingData.functionsHeading.subtitle}
        </p>
      </motion.div>

      {/* Card stack */}
      <motion.div
        viewport={{ once: true, amount: 0.3 }}
        onViewportEnter={() => {
          if (dealt) return;
          setDealt(true);
          setDealing(true);
          setTimeout(() => setDealing(false), 1500);
        }}
        className="relative mx-auto mt-12 h-[480px] w-full max-w-[330px]"
        role="region"
        aria-roledescription="carousel"
        aria-label="Wedding ceremonies"
      >
        <AnimatePresence initial={false} custom={direction}>
          {stack.map(({ depth, index }) => {
            const fn = functions[index];
            const isTop = depth === 0;
            const tilt = depth === 0 ? 0 : (index % 2 ? 1 : -1) * (2 + depth * 1.2);
            return (
              <motion.div
                key={fn.id}
                custom={direction}
                initial={
                  direction === -1 && isTop
                    ? { opacity: 0, x: -380, y: 0, rotate: -18, scale: 1 }
                    : { opacity: 0, y: (depth + 1) * 14, scale: 1 - (depth + 1) * 0.045, rotate: 0 }
                }
                animate={
                  dealt
                    ? {
                        opacity: depth === VISIBLE_BEHIND ? 0.6 : 1,
                        y: depth * 14,
                        rotate: tilt,
                        scale: 1 - depth * 0.045,
                        x: 0,
                      }
                    : { opacity: 0, y: 160, rotate: (depth % 2 ? 1 : -1) * 14, scale: 0.9, x: 0 }
                }
                variants={{
                  // Forward: the top card is flicked off. Backward: the card at the back quietly fades.
                  exit: (dir: 1 | -1) =>
                    dir === 1 && isTop
                      ? { x: -380, rotate: -18, opacity: 0, transition: { duration: 0.45, ease: [0.4, 0, 0.2, 1] } }
                      : { opacity: 0, scale: 0.8, transition: { duration: 0.3 } },
                }}
                exit="exit"
                transition={
                  dealing
                    ? { duration: 0.9, delay: (VISIBLE_BEHIND - depth) * 0.14, ease: [0.22, 1, 0.36, 1] }
                    : { type: "spring", stiffness: 260, damping: 28 }
                }
                drag={isTop ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.7}
                onDragEnd={isTop ? onDragEnd : undefined}
                whileDrag={{ scale: 1.02, cursor: "grabbing" }}
                style={{ zIndex: VISIBLE_BEHIND - depth + 1, transformOrigin: "50% 100%" }}
                className={`absolute inset-0 ${isTop ? "cursor-grab touch-pan-y" : "pointer-events-none"}`}
                aria-hidden={!isTop}
              >
                <CeremonyCard fn={fn} index={index} total={total} />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Controls */}
      <div className="mt-16 flex items-center justify-center gap-5">
        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous ceremony"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/60 text-[#2D5037] transition-colors hover:bg-[#2D5037] hover:text-[#FAF8F2] cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5" aria-live="polite">
          {functions.map((fn, i) => (
            <button
              key={fn.id}
              type="button"
              onClick={() => {
                setDirection(i > active ? 1 : -1);
                setActive(i);
              }}
              aria-label={`Show ${fn.name}`}
              aria-current={i === active}
              className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                i === active ? "w-6 bg-[#C59B27]" : "w-1.5 bg-[#2D5037]/25 hover:bg-[#2D5037]/50"
              }`}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next ceremony"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C59B27]/60 text-[#2D5037] transition-colors hover:bg-[#2D5037] hover:text-[#FAF8F2] cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      <p className="mt-4 flex items-center justify-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#586F5D]/80">
        <motion.span animate={{ x: [-4, 4, -4] }} transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}>
          <Hand className="w-3.5 h-3.5" />
        </motion.span>
        Swipe the cards
      </p>
    </section>
  );
}
