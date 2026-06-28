"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/**
 * Deterministic particle field — fixed positions avoid SSR/CSR hydration
 * mismatch (no Math.random at render). Values picked for an even scatter.
 */
const PARTICLES = [
  { left: 8, top: 18, size: 2, delay: 0, duration: 7 },
  { left: 22, top: 64, size: 3, delay: 1.2, duration: 9 },
  { left: 35, top: 30, size: 2, delay: 0.6, duration: 8 },
  { left: 48, top: 78, size: 2, delay: 2.1, duration: 10 },
  { left: 60, top: 22, size: 3, delay: 0.3, duration: 8.5 },
  { left: 71, top: 56, size: 2, delay: 1.8, duration: 7.5 },
  { left: 83, top: 34, size: 2, delay: 0.9, duration: 9.5 },
  { left: 90, top: 70, size: 3, delay: 1.5, duration: 8 },
  { left: 15, top: 44, size: 2, delay: 2.4, duration: 10.5 },
  { left: 42, top: 50, size: 2, delay: 0.4, duration: 9 },
  { left: 66, top: 82, size: 2, delay: 1.1, duration: 7.8 },
  { left: 78, top: 12, size: 3, delay: 2.0, duration: 8.2 },
] as const;

export function HeroBackground() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  // Mouse-follow light
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.2);
  const sx = useSpring(mx, { stiffness: 60, damping: 20, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 60, damping: 20, mass: 0.6 });
  const lightLeft = useTransform(sx, (v) => `${v * 100}%`);
  const lightTop = useTransform(sy, (v) => `${v * 100}%`);

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const move = (e: MouseEvent) => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      mx.set((e.clientX - rect.left) / rect.width);
      my.set((e.clientY - rect.top) / rect.height);
    };
    window.addEventListener("mousemove", move, { passive: true });
    return () => window.removeEventListener("mousemove", move);
  }, [reduced, mx, my]);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Grid with radial fade mask */}
      <div className="absolute inset-0 bg-grid opacity-[0.6] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />

      {/* Animated gradient blobs */}
      <motion.div
        className="absolute -left-32 -top-32 h-[480px] w-[480px] rounded-full bg-[radial-gradient(circle,rgba(46,125,255,0.22),transparent_60%)] blur-3xl"
        animate={
          reduced
            ? undefined
            : { x: [0, 60, 0], y: [0, 40, 0], scale: [1, 1.1, 1] }
        }
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute -right-32 top-1/3 h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(34,211,238,0.18),transparent_60%)] blur-3xl"
        animate={
          reduced
            ? undefined
            : { x: [0, -50, 0], y: [0, 60, 0], scale: [1, 1.15, 1] }
        }
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Mouse-follow light */}
      <motion.div
        className="absolute h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(46,125,255,0.12),transparent_60%)] blur-2xl"
        style={{ left: lightLeft, top: lightTop }}
      />

      {/* Floating particles */}
      {PARTICLES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-foreground/30"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
          }}
          animate={
            reduced ? undefined : { y: [0, -18, 0], opacity: [0.2, 0.7, 0.2] }
          }
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}

      {/* Bottom fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
