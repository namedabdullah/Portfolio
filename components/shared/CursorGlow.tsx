"use client";

import { useEffect } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

/**
 * Soft radial glow that trails the cursor. Subscribes to pointer movement only
 * on fine pointers (desktop) and never under reduced motion. On touch devices
 * no mousemove fires, so the glow stays parked off-screen and invisible.
 */
export function CursorGlow() {
  const reduced = useReducedMotion();

  const x = useMotionValue(-1000);
  const y = useMotionValue(-1000);
  const springX = useSpring(x, { stiffness: 120, damping: 22, mass: 0.5 });
  const springY = useSpring(y, { stiffness: 120, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduced, x, y]);

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[55] -translate-x-1/2 -translate-y-1/2"
    >
      <div className="h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(46,125,255,0.10),transparent_60%)] blur-2xl" />
    </motion.div>
  );
}
