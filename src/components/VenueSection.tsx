"use client";

import React from "react";
import { motion } from "framer-motion";
import { MapPin, ExternalLink, ArrowUp } from "lucide-react";
import { weddingData } from "@/src/data/weddingData";
import {
  FloralGarlandDivider,
  BotanicalSprig,
} from "@/src/components/TraditionalMotifs";

export function VenueSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <section className="relative pt-10 pb-16 px-6 sm:px-8 flex flex-col items-center text-center">
      {/* Transparent SVG Botanical Garland (zero opaque background box) */}
      <FloralGarlandDivider className="mb-8" />

      {/* 3. Second Shayari / Family Blessings Interlude ("Atithi Devo Bhava") */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.35 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="max-w-sm py-4"
      >
        <p className="text-[11px] uppercase tracking-[0.26em] text-[#C59B27] font-semibold">
          {weddingData.blessingsInterlude.sanskritSubtitle}
        </p>
        <h2 className="mt-2 font-script text-5xl text-[#2D5037]">
          {weddingData.blessingsInterlude.sanskritTitle}
        </h2>

        <div className="my-5 space-y-1 font-serif italic text-lg text-[#2B3A2E]">
          {weddingData.blessingsInterlude.shayariLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <p className="text-sm leading-relaxed text-[#586F5D]">
          {weddingData.blessingsInterlude.gujaratiWelcome}
        </p>
      </motion.div>

      <BotanicalSprig className="my-10 w-8 h-8" />

      {/* 4. Airy Open Venue Section (No heavy boxed card) */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-sm py-4 flex flex-col items-center"
      >
        {/* Subtle Animated Map Pin */}
        <div className="relative flex h-12 w-12 items-center justify-center rounded-full border border-[#C59B27]/45">
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.38, 1], opacity: [0.5, 0, 0.5] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-0 rounded-full border border-[#E8A317]"
          />
          <MapPin className="w-5 h-5 text-[#2D5037]" />
        </div>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[#C59B27] font-semibold">
          {weddingData.venue.eyebrow}
        </p>
        <h3 className="mt-2 font-serif text-3xl font-semibold text-[#2D5037] leading-tight">
          {weddingData.venue.name}
        </h3>
        <p className="mt-1 text-xs uppercase tracking-[0.2em] text-[#586F5D] font-medium">
          {weddingData.venue.city}
        </p>

        <div className="mt-4 space-y-0.5 font-serif text-base text-[#2B3A2E]">
          {weddingData.venue.addressLines.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>

        <motion.a
          href={weddingData.venue.mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.97 }}
          className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#2D5037] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F2] shadow-[0_8px_20px_-6px_rgba(45,80,55,0.45)] transition-colors hover:bg-[#1E3826]"
        >
          <MapPin className="w-4 h-4 text-[#F2C14E]" />
          <span>{weddingData.venue.mapButtonLabel}</span>
          <ExternalLink className="w-3.5 h-3.5 opacity-80" />
        </motion.a>
      </motion.div>

      {/* Closing Footer */}
      <footer className="mt-14 w-full flex flex-col items-center">
        <FloralGarlandDivider className="mb-6" />

        <p className="font-script text-4xl text-[#2D5037]">
          {weddingData.monogram}
        </p>

        <p className="mt-3 font-serif text-lg text-[#2B3A2E]">
          {weddingData.footer.familiesLine}
        </p>
        <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#586F5D]">
          {weddingData.footer.closingNote}
        </p>

        <motion.button
          type="button"
          onClick={scrollToTop}
          whileTap={{ scale: 0.95 }}
          className="mt-8 inline-flex items-center gap-1.5 border-b border-[#2D5037]/35 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2D5037] transition-colors hover:border-[#2D5037] cursor-pointer"
        >
          <ArrowUp className="w-3.5 h-3.5 text-[#C59B27]" />
          <span>{weddingData.footer.backToTopLabel}</span>
        </motion.button>
      </footer>
    </section>
  );
}
