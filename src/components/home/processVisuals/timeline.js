"use client";

import { useEffect, useState, useSyncExternalStore } from "react";

// Small timeline helpers shared by the process visuals. All times are in ms.

export const clamp01 = (x) => Math.min(1, Math.max(0, x));
export const easeOut = (p) => 1 - (1 - p) ** 3;

/** 0 → 1 while t moves from `start` to `start + length` (eased) */
export const progress = (t, start, length) => easeOut(clamp01((t - start) / length));

/** Number counting up from 0 to `value` between `start` and `start + length` */
export const countUp = (value, t, start, length) => Math.round(value * progress(t, start, length));

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function subscribeReducedMotion(callback) {
  const query = window.matchMedia(REDUCED_MOTION);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
}

/** true when the visitor asked the OS for reduced motion (false on the server) */
export function useReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );
}

/**
 * Milliseconds since the visual started playing, looping every `cycle` ms.
 * Keeps its last frame while paused, so a fading-out visual does not jump.
 * Visitors who prefer reduced motion get the finished frame and no timer.
 */
export function useElapsed(playing, cycle) {
  const reduced = useReducedMotion();
  const [t, setT] = useState(0);

  useEffect(() => {
    if (!playing || reduced) return undefined;
    const startedAt = performance.now();
    const tick = () => setT((performance.now() - startedAt) % cycle);
    const frame = requestAnimationFrame(tick);
    const id = setInterval(tick, 50);
    return () => {
      cancelAnimationFrame(frame);
      clearInterval(id);
    };
  }, [playing, reduced, cycle]);

  return reduced ? cycle - 1 : t;
}
