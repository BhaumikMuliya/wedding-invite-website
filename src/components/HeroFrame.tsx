"use client";

import React from "react";
import { weddingData } from "@/src/data/weddingData";
import { FloralCorner, ToranBand } from "@/src/components/TraditionalMotifs";

/**
 * The hero's decorative frame: toran across the top and Canva floral bouquets in the
 * upper corners. Rendered by both the hero and the door intro at identical positions,
 * so walking through the doors feels continuous.
 */
export function HeroFrame({ showCorners = true }: { showCorners?: boolean }) {
  const floralCorner = weddingData.assets.floralCorner;
  return (
    <>
      {showCorners && floralCorner && (
        <>
          <FloralCorner
            src={floralCorner}
            corner="top-left"
            className="z-10 w-[min(42%,20svh)] max-w-[220px] lg:w-[42%] lg:max-w-[340px] top-6 opacity-95"
          />
          <FloralCorner
            src={floralCorner}
            corner="top-right"
            className="z-10 w-[min(42%,20svh)] max-w-[220px] lg:w-[42%] lg:max-w-[340px] top-6 opacity-95"
          />
        </>
      )}
      <ToranBand className="absolute inset-x-0 top-0 z-20" />
    </>
  );
}
