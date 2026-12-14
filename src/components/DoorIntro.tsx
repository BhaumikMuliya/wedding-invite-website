"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HeroFrame } from "@/src/components/HeroFrame";

export const DOOR_SWING_MS = 1900;
export const DOOR_EXIT_MS = 2200;

/** Heavy-door easing: a slow push to start, then it glides open and settles. */
const SWING_EASE: [number, number, number, number] = [0.55, 0, 0.2, 1];
const WALK_EASE: [number, number, number, number] = [0.45, 0, 0.15, 1];

/**
 * One door leaf. Both leaves show halves of the same Canva watercolour door painting,
 * so the closed doors read as a single image with a real centre seam.
 */
function DoorLeaf({ side, opening, src }: { side: "left" | "right"; opening: boolean; src: string }) {
  const isLeft = side === "left";
  return (
    <motion.div
      initial={false}
      // Doors swing INWARD (away from the guest): left leaf +Y, right leaf -Y.
      animate={opening ? { rotateY: isLeft ? 84 : -84, opacity: [1, 1, 0] } : { rotateY: 0, opacity: 1 }}
      transition={{
        rotateY: { duration: DOOR_SWING_MS / 1000, ease: SWING_EASE, delay: 0.12 },
        opacity: { duration: DOOR_SWING_MS / 1000, times: [0, 0.78, 1], delay: 0.12 },
      }}
      style={{ transformOrigin: isLeft ? "left center" : "right center", backfaceVisibility: "hidden" }}
      className="relative h-full w-1/2 overflow-hidden"
    >
      {/* Half of the painting: the inner layer is screen-wide and anchored to this leaf's outer edge */}
      <div
        className={`absolute inset-y-0 w-[200%] ${isLeft ? "left-0" : "right-0"}`}
        style={{ backgroundImage: `url('${src}')`, backgroundSize: "cover", backgroundPosition: "center" }}
      />
      {/* Hinge shadow + thickness at the seam */}
      <div
        className={`absolute inset-y-0 ${isLeft ? "right-0 bg-gradient-to-l" : "left-0 bg-gradient-to-r"} w-3 from-[#6B4E1F]/25 to-transparent`}
      />
      {/* As the face turns away from the light it darkens, like real wood in a doorway */}
      <motion.div
        initial={false}
        animate={{ opacity: opening ? 0.55 : 0 }}
        transition={{ duration: DOOR_SWING_MS / 1000, ease: "easeIn", delay: 0.12 }}
        className={`absolute inset-0 ${isLeft ? "bg-gradient-to-r" : "bg-gradient-to-l"} from-[#3B2A12]/10 to-[#3B2A12]/70`}
      />
    </motion.div>
  );
}

/**
 * Mobile-only haveli door intro. It shares the hero's toran and floral corners at the same
 * positions, so when the doors swing in and the view moves forward, the guest simply
 * "walks through" into the invitation.
 */
export function DoorIntro({
  state,
  onOpen,
  doorImage,
}: {
  state: "closed" | "opening" | "opened";
  onOpen: () => void;
  doorImage: string;
}) {
  const opening = state === "opening";

  return (
    <AnimatePresence>
      {state !== "opened" && (
        <motion.div
          key="haveli-doors"
          exit={{ opacity: 0, transition: { duration: 0.35 } }}
          onClick={onOpen}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") onOpen();
          }}
          role="button"
          tabIndex={0}
          aria-label="Open the invitation"
          className="fixed inset-0 z-50 cursor-pointer overflow-hidden lg:hidden"
        >
          {/* Doorway: moves toward the guest while the doors swing in (the walk-in) */}
          <motion.div
            initial={false}
            animate={opening ? { scale: 1.45 } : { scale: 1 }}
            transition={{ duration: DOOR_EXIT_MS / 1000, ease: WALK_EASE, delay: 0.25 }}
            className="absolute inset-0 flex"
            style={{ perspective: "1100px", perspectiveOrigin: "50% 45%" }}
          >
            <DoorLeaf side="left" opening={opening} src={doorImage} />
            <DoorLeaf side="right" opening={opening} src={doorImage} />

            {/* Warm light leaking through the seam: the only invitation to tap */}
            <motion.div
              aria-hidden="true"
              initial={false}
              animate={
                opening
                  ? { opacity: [0.9, 1, 0], scaleX: [1, 30, 60] }
                  : { opacity: [0.35, 0.8, 0.35], scaleX: 1 }
              }
              transition={
                opening
                  ? { duration: 1.2, ease: "easeOut" }
                  : { duration: 2.8, repeat: Infinity, ease: "easeInOut" }
              }
              className="pointer-events-none absolute inset-y-0 left-1/2 w-1 -translate-x-1/2 bg-gradient-to-b from-transparent via-[#FFE7A8] to-transparent blur-[2px]"
            />
          </motion.div>

          {/* Same toran as the hero, at the same spot.
              The floral corners stay in the hero and are revealed as the doors part. */}
          <div className="pointer-events-none absolute inset-0">
            <HeroFrame showCorners={false} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
