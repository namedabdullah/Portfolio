"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { fadeInUp, revealViewport, staggerContainer } from "@/lib/motion";

/** Section heading block: small eyebrow label + large bold title + optional lead. */
export function SectionTitle({
  eyebrow,
  title,
  lead,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title: string;
  lead?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <motion.div
      variants={staggerContainer(0.1)}
      initial="hidden"
      whileInView="visible"
      viewport={revealViewport}
      className={cn(
        "flex flex-col gap-4",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <motion.span
          variants={fadeInUp}
          className="text-xs font-medium uppercase tracking-[0.25em] text-accent-cyan"
        >
          {eyebrow}
        </motion.span>
      )}
      <motion.h2
        variants={fadeInUp}
        className="max-w-3xl text-balance text-4xl font-bold leading-tight md:text-5xl"
      >
        {title}
      </motion.h2>
      {lead && (
        <motion.p
          variants={fadeInUp}
          className="max-w-2xl text-base text-muted md:text-lg"
        >
          {lead}
        </motion.p>
      )}
    </motion.div>
  );
}
