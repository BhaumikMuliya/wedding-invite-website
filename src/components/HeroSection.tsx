"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pointer } from "lucide-react";
import { weddingData } from "@/src/data/weddingData";
import {
  HeritageVenueBackdrop,
  FloralGarlandDivider,
  BotanicalSprig,
  GaneshaIcon,
  PaisleyMotif,
  MandalaWatermark,
  KalashIcon,
} from "@/src/components/TraditionalMotifs";
import { PetalShower } from "@/src/components/PetalShower";
import { DoorIntro, DOOR_EXIT_MS } from "@/src/components/DoorIntro";
import { HeroFrame } from "@/src/components/HeroFrame";
import { useScrollRoot, useScrollLock } from "@/src/components/ScrollRoot";

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SHOWER_START_MS = 650;
const SHOWER_DURATION_MS = 8000;
const DESKTOP_QUERY = "(min-width: 1024px)";

/**
 * Soft vignette for the palace painting: fades all four edges into the paper so the
 * image never shows a cut line, even when it is wider than the screen.
 */
const PALACE_MASK =
  "linear-gradient(to right, transparent 0%, transparent 7%, #000 24%, #000 76%, transparent 93%, transparent 100%), " +
  "linear-gradient(to bottom, transparent 0%, #000 26%, #000 84%, transparent 100%)";

export function HeroSection() {
  const [doorState, setDoorState] = useState<"closed" | "opening" | "opened">("closed");
  const [revealed, setRevealed] = useState(false);
  const [showerOn, setShowerOn] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const heroRef = useRef<HTMLElement>(null);
  const startedRef = useRef(false);

  const scrollRoot = useScrollRoot();
  const { scrollYProgress } = useScroll({
    container: scrollRoot,
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const mandalaRotate = useTransform(scrollYProgress, [0, 1], [0, 60]);

  const startShower = useCallback((delay: number) => {
    setTimeout(() => setShowerOn(true), delay);
    setTimeout(() => setShowerOn(false), delay + SHOWER_DURATION_MS);
  }, []);

  /** Mobile: tap/scroll on the doors walks the guest in. */
  const openDoors = useCallback(() => {
    if (startedRef.current) return;
    startedRef.current = true;
    setDoorState("opening");
    setRevealed(true);
    startShower(SHOWER_START_MS);
    setTimeout(() => setDoorState("opened"), DOOR_EXIT_MS);
  }, [startShower]);

  // Desktop has no doors: show the invitation straight away (with the petal shower).
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (!window.matchMedia(DESKTOP_QUERY).matches || startedRef.current) return;
      startedRef.current = true;
      setIsDesktop(true);
      setDoorState("opened");
      setRevealed(true);
      startShower(300);
    });
    return () => cancelAnimationFrame(frame);
  }, [startShower]);

  // While the doors are closed (mobile), stay at the top and let any scroll/swipe open them.
  const doorsClosed = doorState !== "opened" && !isDesktop;
  useScrollLock(doorsClosed);
  useEffect(() => {
    if (!doorsClosed) return;
    const open = () => openDoors();
    window.addEventListener("wheel", open, { passive: true });
    window.addEventListener("touchmove", open, { passive: true });
    return () => {
      window.removeEventListener("wheel", open);
      window.removeEventListener("touchmove", open);
    };
  }, [doorsClosed, openDoors]);

  /** Entrance for hero content once the guest is through the doors. */
  const rise = (delay: number) => ({
    initial: { opacity: 0, y: 14 },
    animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 },
    transition: { duration: 1, delay: revealed ? 0.55 + delay : 0, ease: EASE_OUT },
  });

  return (
    <>
      <PetalShower active={showerOn} />
      <DoorIntro state={doorState} onOpen={openDoors} doorImage={weddingData.assets.doorImage} />

      {/* FIRST SCREEN: exactly one mobile viewport; edge to edge on desktop */}
      <section
        ref={heroRef}
        id="top"
        className="relative flex h-svh min-h-[620px] w-full flex-col items-center overflow-hidden text-center"
      >
        <HeroFrame />

        {/* Walk-in: content starts slightly "closer" and settles as the guest steps through */}
        <motion.div
          initial={{ scale: 1.08 }}
          animate={{ scale: revealed ? 1 : 1.08 }}
          transition={{ duration: DOOR_EXIT_MS / 1000, ease: [0.45, 0, 0.15, 1], delay: revealed ? 0.25 : 0 }}
          style={{ transformOrigin: "50% 40%" }}
          className="relative z-10 flex w-full shrink-0 flex-col items-center pt-[min(8.5svh,96px)] lg:pt-[6svh]"
        >
          {/* Ganesh invocation */}
          <motion.div {...rise(0)} className="flex flex-col items-center px-4">
            <GaneshaIcon className="w-9 h-9 lg:w-11 lg:h-11 text-[#7A1F4B]" />
            <p className="mt-1 font-deva text-lg lg:text-xl text-[#B5730A]">{weddingData.auspiciousHeaderDeva}</p>
            <p className="mt-0.5 font-display text-[9px] lg:text-[11px] uppercase tracking-[0.32em] text-[#86566A]">
              Shree Ganeshay Namah
            </p>
          </motion.div>

          {/* Couple names over a slowly turning mandala */}
          <motion.div
            style={{ y: textY, opacity: textOpacity }}
            className="relative flex flex-col items-center px-6 pt-[3svh]"
          >
            <motion.div
              aria-hidden="true"
              style={{ rotate: mandalaRotate }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 -z-10"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                animate={revealed ? { opacity: 0.22, scale: 1 } : { opacity: 0, scale: 0.85 }}
                transition={{ duration: 1.8, delay: revealed ? 0.6 : 0, ease: EASE_OUT }}
              >
                <MandalaWatermark className="w-[330px] h-[330px] lg:w-[480px] lg:h-[480px] animate-mandala-slow" />
              </motion.div>
            </motion.div>

            <motion.p {...rise(0.1)} className="mb-2 font-display text-[10px] lg:text-xs uppercase tracking-[0.34em] text-[#86566A]">
              Together with their families
            </motion.p>

            <motion.h1
              {...rise(0.2)}
              className="font-script text-[clamp(52px,8.5svh,68px)] sm:text-[clamp(56px,8.5svh,80px)] leading-[1.02] text-[#7A1F4B] font-normal"
            >
              {weddingData.bride.name}
            </motion.h1>

            <motion.span
              initial={{ opacity: 0, scale: 0.6 }}
              animate={revealed ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.8, delay: revealed ? 0.95 : 0, ease: EASE_OUT }}
              className="-my-1 font-flourish text-4xl sm:text-5xl lg:text-6xl gold-foil"
            >
              &amp;
            </motion.span>

            <motion.h2
              {...rise(0.35)}
              className="font-script text-[clamp(52px,8.5svh,68px)] sm:text-[clamp(56px,8.5svh,80px)] leading-[1.02] text-[#7A1F4B] font-normal"
            >
              {weddingData.groom.name}
            </motion.h2>

            <motion.div {...rise(0.5)} className="mt-4 flex items-center gap-3">
              <span className="h-px w-5 sm:w-8 bg-[#C59B27]/60" />
              <p className="whitespace-nowrap font-display text-[11px] sm:text-sm lg:text-base tracking-[0.14em] sm:tracking-[0.2em] uppercase text-[#7A1F4B]">
                {weddingData.mainDate.dayOfWeek} · {weddingData.mainDate.fullDate}
              </p>
              <span className="h-px w-5 sm:w-8 bg-[#C59B27]/60" />
            </motion.div>

            <motion.p {...rise(0.6)} className="mt-1.5 font-serif italic text-lg lg:text-xl text-[#86566A]">
              request the honour of your presence
            </motion.p>

            {/* Scroll cue: just a gently bobbing pointing hand, no text */}
            <motion.a
              href="#story"
              aria-label="Scroll down to our story"
              {...rise(0.75)}
              className="mt-2 inline-flex h-10 w-10 items-center justify-center rounded-full text-[#C59B27] transition-colors hover:text-[#A87F18]"
            >
              <motion.span
                className="block"
                animate={{ y: [0, 7, 0] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              >
                <Pointer className="h-6 w-6 rotate-180" strokeWidth={1.5} />
              </motion.span>
            </motion.a>
          </motion.div>
        </motion.div>

        {/* Canva watercolour Gujarati palace, flush with the bottom of the screen.
            The wrapper fills the space left under the text (and tucks slightly beneath it,
            where the palace's sky is faded out anyway). It is a size container, so the image
            is sized from BOTH the space's width and height (cqw/cqh): it can never overflow
            the bottom and get a hard cut line, on any screen.
            Blend + walk-in live on this wrapper (a transformed parent would isolate the blend). */}
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={revealed ? { scale: 1, opacity: 1 } : { scale: 1.1, opacity: 0 }}
          transition={{ duration: DOOR_EXIT_MS / 1000, ease: [0.45, 0, 0.15, 1], delay: revealed ? 0.2 : 0 }}
          style={{ transformOrigin: "50% 100%", containerType: "size" }}
          className="pointer-events-none relative z-0 mt-[1.5svh] flex min-h-0 w-full flex-1 select-none items-end justify-center blend-paper"
        >
          {weddingData.assets.heroIllustration ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={weddingData.assets.heroIllustration}
              alt="Watercolour pink palace with marigold garlands"
              draggable={false}
              className="block h-auto max-w-none shrink-0 w-[min(120cqw,177cqh)] sm:w-[min(100cqw,177cqh)] lg:w-[min(860px,62cqw,177cqh)]"
              style={{ maskImage: PALACE_MASK, WebkitMaskImage: PALACE_MASK, maskComposite: "intersect", WebkitMaskComposite: "source-in" }}
            />
          ) : (
            <HeritageVenueBackdrop className="w-full h-auto" />
          )}
        </motion.div>
      </section>

      {/* Parents & shayari */}
      <section id="story" className="relative px-6 py-16 flex flex-col items-center text-center overflow-hidden">
        <PaisleyMotif className="pointer-events-none absolute -left-4 top-24 w-20 h-24 opacity-[0.14] rotate-[-18deg]" />
        <PaisleyMotif className="pointer-events-none absolute -right-4 bottom-24 w-20 h-24 opacity-[0.14] rotate-[160deg]" />

        <FloralGarlandDivider className="mb-8" />

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="max-w-sm text-balance font-serif italic text-xl sm:text-[22px] leading-relaxed text-[#86566A]"
        >
          &ldquo;{weddingData.openingShayari}&rdquo;
        </motion.blockquote>

        <KalashIcon className="my-8 w-10 h-10" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="space-y-9"
        >
          {/* Bride-side invitation: the bride is always named first */}
          {[weddingData.bride, weddingData.groom].map((person, idx) => (
            <React.Fragment key={person.fullName}>
              {idx === 1 && <BotanicalSprig className="mx-auto w-7 h-7" />}
              <div>
                <p className="whitespace-nowrap font-script text-[clamp(40px,12.5vw,52px)] text-[#7A1F4B] leading-tight">
                  {person.fullName}
                </p>
                <p className="mt-1 text-[10px] uppercase tracking-[0.28em] text-[#C59B27] font-semibold">
                  {person.parentsLabel}
                </p>
                {/* Parents' names on deliberate lines, sized so neither line ever wraps */}
                <p className="mt-1 font-serif text-[clamp(17px,5.2vw,21px)] leading-snug text-[#43202F]">
                  {person.parentsLines.map((line) => (
                    <span key={line} className="block whitespace-nowrap">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            </React.Fragment>
          ))}

          {/* Editorial date lockup */}
          <div className="pt-4 flex flex-col items-center">
            <p className="font-display text-xs uppercase tracking-[0.34em] text-[#86566A]">{weddingData.mainDate.month}</p>
            <div className="mt-2 flex items-center justify-center gap-4 sm:gap-5">
              <span className="font-display text-[11px] uppercase tracking-[0.22em] text-[#86566A]">
                {weddingData.mainDate.dayOfWeek}
              </span>
              <span className="border-x border-[#C59B27]/65 px-5 py-1 font-display text-5xl font-semibold leading-none gold-foil">
                {weddingData.mainDate.day}
              </span>
              <span className="font-display text-[11px] uppercase tracking-[0.22em] text-[#86566A]">
                {weddingData.mainDate.year}
              </span>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}
