"use client";

import React, { createContext, useContext, useEffect, useRef } from "react";

/**
 * The page never scrolls the browser window. Everything scrolls inside this fixed,
 * full-screen container instead, so mobile browsers keep their URL bar in place and
 * the viewport height never changes mid-scroll (no svh/lvh layout jumps).
 */
const ScrollRootContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function ScrollRoot({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <ScrollRootContext.Provider value={ref}>
      <div
        ref={ref}
        id="scroll-root"
        className={`fixed inset-0 overflow-x-hidden overflow-y-auto overscroll-none scroll-smooth [-webkit-overflow-scrolling:touch] ${className}`}
      >
        {children}
      </div>
    </ScrollRootContext.Provider>
  );
}

/** Ref to the page's scroll container. Pass it as `container` to framer-motion's useScroll. */
export function useScrollRoot() {
  const ref = useContext(ScrollRootContext);
  if (!ref) throw new Error("useScrollRoot must be used inside <ScrollRoot>");
  return ref;
}

/** While `locked` is true, pin the page at the top and stop it scrolling (used behind the doors). */
export function useScrollLock(locked: boolean) {
  const ref = useScrollRoot();
  useEffect(() => {
    const root = ref.current;
    if (!locked || !root) return;
    root.scrollTop = 0;
    root.style.overflowY = "hidden";
    return () => {
      root.style.overflowY = "";
    };
  }, [locked, ref]);
}
