"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { weddingData } from "@/src/data/weddingData";
import {
  HeritageVenueBackdrop,
  FloralGarlandDivider,
  BotanicalSprig,
  HangingLantern,
  CornerBotanicals,
} from "@/src/components/TraditionalMotifs";

export function HeroSection() {
  const [doorState, setDoorState] = useState<"closed" | "opening" | "opened">("closed");
  const heroRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  // GPU-composited parallax layers on scroll
  const textY = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.15]);
  const palaceY = useTransform(scrollYProgress, [0, 1], [0, 36]);
  const palaceScale = useTransform(scrollYProgress, [0, 1], [1, 1.05]);

  const openDoors = () => {
    if (doorState !== "closed") return;
    setDoorState("opening");
    setTimeout(() => {
      setDoorState("opened");
    }, 950);
  };

  useEffect(() => {
    if (doorState !== "closed") return;
    const handleFirstScroll = () => {
      if (window.scrollY > 10) {
        openDoors();
      }
    };
    window.addEventListener("scroll", handleFirstScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleFirstScroll);
  });

  return (
    <>
      {/* Old Indian Palace Door Opening Frame Animation */}
      <AnimatePresence>
        {doorState !== "opened" && (
          <motion.div
            key="palace-doors"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45, ease: "easeOut" } }}
            onClick={openDoors}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#233D2B]/35 backdrop-blur-[2px] cursor-pointer overflow-hidden"
            role="dialog"
            aria-label="Open Indian Palace Doors"
          >
            {/* Outer Palace Archway Frame */}
            <div
              className="relative w-full max-w-[520px] h-full max-h-[920px] flex overflow-hidden shadow-2xl border-x-[6px] border-[#C59B27]/65"
              style={{ perspective: "1400px" }}
            >
              {/* Ornate 5-Lobed Cusped Mughal Archway (inspired by Canva Mehraab frames) */}
              <svg
                viewBox="0 0 520 150"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 z-30 w-full h-32 sm:h-36"
              >
                <path
                  d="M0 0 H520 V110 C495 110 480 96 472 80 C445 92 415 80 404 58 C372 72 338 58 322 36 C295 48 274 30 260 12 C246 30 225 48 198 36 C182 58 148 72 116 58 C105 80 75 92 48 80 C40 96 25 110 0 110 Z"
                  fill="#2D5037"
                  stroke="#C59B27"
                  strokeWidth="2.5"
                />
                <path
                  d="M12 98 C35 98 48 86 55 72 C80 82 108 72 118 52 C148 64 180 52 195 32 C220 42 244 26 260 12 C276 26 300 42 325 32 C340 52 372 64 402 52 C412 72 440 82 465 72 C472 86 485 98 508 98"
                  fill="none"
                  stroke="#F2C14E"
                  strokeOpacity="0.65"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
              </svg>

              {/* Hanging Golden Indian Lanterns inside the arch */}
              <motion.div
                animate={{ rotate: [-1.8, 1.8, -1.8] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                className="pointer-events-none absolute left-5 sm:left-8 top-20 z-30"
              >
                <HangingLantern className="w-8 sm:w-9 h-28" />
              </motion.div>
              <motion.div
                animate={{ rotate: [1.8, -1.8, 1.8] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "top center" }}
                className="pointer-events-none absolute right-5 sm:right-8 top-20 z-30"
              >
                <HangingLantern className="w-8 sm:w-9 h-28" />
              </motion.div>

              {/* Left Carved Indian Palace Door */}
              <motion.div
                initial={{ rotateY: 0, x: "0%" }}
                animate={
                  doorState === "opening"
                    ? { rotateY: -88, x: "-12%", opacity: 0.35 }
                    : { rotateY: 0, x: "0%", opacity: 1 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "left center", transformStyle: "preserve-3d" }}
                className="relative w-1/2 h-full bg-gradient-to-br from-[#F3EFE2] via-[#EAE3CE] to-[#DFD5BA] border-r-2 border-[#C59B27]/80 flex flex-col justify-between p-4 sm:p-6 pt-24"
              >
                {/* Carved Door Panels */}
                <div className="flex-1 grid grid-rows-3 gap-3.5 my-2">
                  {[0, 1, 2].map((panel) => (
                    <div
                      key={panel}
                      className="relative rounded-t-3xl rounded-b-lg border-2 border-[#C59B27]/55 bg-[#FAF8F2]/65 shadow-inner flex items-center justify-center"
                    >
                      <div className="h-3/4 w-3/4 rounded-t-2xl rounded-b border border-[#2D5037]/20 flex items-center justify-center">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C59B27]/70" />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Left Brass Door Ring */}
                <div className="absolute right-3 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                  <div className="h-8 w-8 rounded-full border-[3px] border-[#C59B27] bg-[#FAF8F2] shadow-md flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-[#2D5037]" />
                  </div>
                </div>
              </motion.div>

              {/* Right Carved Indian Palace Door */}
              <motion.div
                initial={{ rotateY: 0, x: "0%" }}
                animate={
                  doorState === "opening"
                    ? { rotateY: 88, x: "12%", opacity: 0.35 }
                    : { rotateY: 0, x: "0%", opacity: 1 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "right center", transformStyle: "preserve-3d" }}
                className="relative w-1/2 h-full bg-gradient-to-bl from-[#F3EFE2] via-[#EAE3CE] to-[#DFD5BA] border-l-2 border-[#C59B27]/80 flex flex-col justify-between p-4 sm:p-6 pt-24"
              >
                {/* Carved Door Panels */}
                <div className="flex-1 grid grid-rows-3 gap-3.5 my-2">
                  {[0, 1, 2].map((panel) => (
                    <div
                      key={panel}
                      className="relative rounded-t-3xl rounded-b-lg border-2 border-[#C59B27]/55 bg-[#FAF8F2]/65 shadow-inner flex items-center justify-center"
                    >
                      <div className="h-3/4 w-3/4 rounded-t-2xl rounded-b border border-[#2D5037]/20 flex items-center justify-center">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#C59B27]/70" />
                      </div>
                    </div>
                  ))}
                </div>
                {/* Right Brass Door Ring */}
                <div className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
                  <div className="h-8 w-8 rounded-full border-[3px] border-[#C59B27] bg-[#FAF8F2] shadow-md flex items-center justify-center">
                    <span className="h-2 w-2 rounded-full bg-[#2D5037]" />
                  </div>
                </div>
              </motion.div>

              {/* Center Tap-to-Open Medallion */}
              <motion.div
                animate={
                  doorState === "opening"
                    ? { scale: 1.2, opacity: 0 }
                    : { scale: 1, opacity: 1 }
                }
                transition={{ duration: 0.35 }}
                className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
              >
                <div className="rounded-full border-2 border-[#C59B27] bg-[#FAF8F2]/95 px-6 py-3 shadow-[0_12px_32px_rgba(45,80,55,0.28)]">
                  <p className="font-script text-3xl text-[#2D5037] leading-none">
                    {weddingData.entryOverlay.sealLabel}
                  </p>
                  <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-[#586F5D] font-semibold">
                    Tap to Open Doors
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FIRST SCREEN: Pure Editorial Layout matching reference */}
      <section
        ref={heroRef}
        id="top"
        className="relative min-h-[100dvh] flex flex-col justify-between items-center text-center pt-7 overflow-hidden"
      >
        {/* Transparent White-Floral, Yellow-Flower & Green-Leaf Corner Framing */}
        <CornerBotanicals />

        {/* Very Top: Single line text saying Shree Ganeshay Namah (no illustration or note) */}
        <motion.p
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 px-4 text-[11px] uppercase tracking-[0.28em] text-[#586F5D] font-medium"
        >
          Shree Ganeshay Namah
        </motion.p>

        {/* Center of Screen: Cursive Bride & Groom Names with Scroll Parallax */}
        <motion.div
          style={{ y: textY, opacity: textOpacity }}
          className="relative z-10 flex flex-col items-center px-6 my-auto py-8"
        >
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.1 }}
            className="font-script text-[64px] sm:text-[76px] leading-[1.05] text-[#2D5037] font-normal"
          >
            {weddingData.bride.name}
          </motion.h1>

          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="my-1 font-serif italic text-2xl sm:text-3xl text-[#C59B27]"
          >
            &amp;
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.2 }}
            className="font-script text-[64px] sm:text-[76px] leading-[1.05] text-[#2D5037] font-normal"
          >
            {weddingData.groom.name}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.35 }}
            className="mt-5 font-serif italic text-lg sm:text-xl text-[#586F5D]"
          >
            We are getting married · {weddingData.mainDate.fullDate}
          </motion.p>

          <motion.a
            href="#story"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 inline-flex items-center gap-2 border-b border-[#2D5037]/40 pb-1 text-[10px] uppercase tracking-[0.26em] text-[#2D5037] font-semibold hover:border-[#2D5037] transition-colors"
          >
            <span>Unfold Our Story</span>
            <ArrowDown className="w-3 h-3 text-[#C59B27]" />
          </motion.a>
        </motion.div>

        {/* Bottom of First Screen: Transparent Wedding Venue Graphic with Parallax */}
        <motion.div
          style={{ y: palaceY, scale: palaceScale }}
          className="relative z-0 w-full pointer-events-none select-none mt-auto"
        >
          <HeritageVenueBackdrop className="w-full h-auto" />
        </motion.div>
      </section>

      {/* SECOND BEAT: Airy Parents & Shayari Section (No Boxed Cards) */}
      <section
        id="story"
        className="relative px-6 py-16 flex flex-col items-center text-center"
      >
        <FloralGarlandDivider className="mb-8" />

        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75 }}
          className="max-w-sm font-serif italic text-lg sm:text-xl leading-relaxed text-[#586F5D]"
        >
          &ldquo;{weddingData.openingShayari}&rdquo;
        </motion.blockquote>

        <BotanicalSprig className="my-8 w-8 h-8" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className="space-y-8"
        >
          <div>
            <p className="font-script text-4xl text-[#2D5037]">
              {weddingData.bride.name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#C59B27] font-semibold">
              {weddingData.bride.parentsLabel}
            </p>
            <p className="mt-1 font-serif text-lg text-[#2B3A2E]">
              {weddingData.bride.parentsNames}
            </p>
          </div>

          <div>
            <p className="font-script text-4xl text-[#2D5037]">
              {weddingData.groom.name}
            </p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#C59B27] font-semibold">
              {weddingData.groom.parentsLabel}
            </p>
            <p className="mt-1 font-serif text-lg text-[#2B3A2E]">
              {weddingData.groom.parentsNames}
            </p>
          </div>

          {/* Editorial Date Lockup (inspired by Canva minimal floral reference) */}
          <div className="pt-4 flex flex-col items-center">
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#586F5D] font-medium">
              February
            </p>
            <div className="mt-2 flex items-center justify-center gap-4 sm:gap-5">
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#586F5D] font-medium">
                {weddingData.mainDate.dayOfWeek}
              </span>
              <span className="border-x border-[#C59B27]/65 px-5 py-0.5 font-serif text-4xl font-semibold text-[#2D5037] leading-none">
                14
              </span>
              <span className="text-[11px] uppercase tracking-[0.22em] text-[#586F5D] font-medium">
                2027
              </span>
            </div>
            <p className="mt-3 font-serif italic text-sm text-[#586F5D]">
              {weddingData.mainDate.vikramSamvat}
            </p>
          </div>
        </motion.div>
      </section>
    </>
  );
}
