"use client";

import React from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/src/data/weddingData";
import {
  MandalaDivider,
  RitualIcon,
  BotanicalSprig,
} from "@/src/components/TraditionalMotifs";

export function FunctionsCarousel() {
  const functions = weddingData.functions;

  return (
    <section id="functions" className="relative py-12 px-6 sm:px-8">
      <MandalaDivider className="mb-8" />

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <p className="text-[11px] uppercase tracking-[0.28em] text-[#C59B27] font-semibold">
          {weddingData.functionsHeading.eyebrow}
        </p>
        <h2 className="mt-2 font-script text-5xl sm:text-6xl text-[#2D5037]">
          {weddingData.functionsHeading.title}
        </h2>
        <p className="mt-2 mx-auto max-w-xs font-serif italic text-base text-[#586F5D]">
          {weddingData.functionsHeading.subtitle}
        </p>
      </motion.div>

      {/* Airy, Cardless Editorial Ceremony List with Generous Whitespace */}
      <div className="mt-14 space-y-14">
        {functions.map((fn, idx) => (
          <motion.article
            key={fn.id}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col items-center text-center"
          >
            {/* Small Transparent Ritual Illustration */}
            <div className="text-[#2D5037] mb-3">
              <RitualIcon icon={fn.icon} className="w-10 h-10" />
            </div>

            {/* Day & Order Label */}
            <p className="text-[10px] uppercase tracking-[0.26em] text-[#C59B27] font-semibold">
              0{idx + 1} · {fn.dayLabel}
            </p>

            {/* Ceremony Name */}
            <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#2D5037] tracking-tight">
              {fn.name}
            </h3>

            {/* Date & Time */}
            <p className="mt-1.5 text-xs uppercase tracking-[0.18em] text-[#2B3A2E] font-medium">
              {fn.date} &nbsp;·&nbsp; {fn.time}
            </p>

            {/* Short Poetic Description */}
            <p className="mt-3 max-w-xs font-serif italic text-base leading-relaxed text-[#586F5D]">
              {fn.description}
            </p>

            {/* Vibe & Dress Code */}
            <p className="mt-2 text-[11px] uppercase tracking-[0.16em] text-[#586F5D]/85">
              {fn.vibe} · {fn.dressCode}
            </p>

            {/* Subtle Botanical Sprig Separator */}
            {idx < functions.length - 1 && (
              <div className="mt-10 flex items-center justify-center gap-3 w-full max-w-[180px]">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C59B27]/40" />
                <BotanicalSprig className="w-6 h-6" />
                <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C59B27]/40" />
              </div>
            )}
          </motion.article>
        ))}
      </div>
    </section>
  );
}
