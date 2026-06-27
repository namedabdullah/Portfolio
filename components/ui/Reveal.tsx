"use client";

import { motion, type Variants } from "framer-motion";
import { fadeInUp, revealViewport } from "@/lib/motion";

/** Reveals its children with a scroll-triggered fade/slide. */
export function Reveal({
  children,
  className,
  variants = fadeInUp,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  variants?: Variants;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      transition={delay ? { delay } : undefined}
    >
      {children}
    </motion.div>
  );
}
