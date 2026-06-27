"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import type { TimelineItem } from "@/types";
import { fadeInUp, revealViewport } from "@/lib/motion";

/**
 * Vertical timeline whose connecting line fills as the section scrolls into
 * view; each entry reveals on scroll.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 80%", "end 60%"],
  });
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.4,
  });

  return (
    <div ref={ref} className="relative mt-14 pl-8 md:pl-10">
      {/* Track + animated fill */}
      <div className="absolute left-[7px] top-2 h-full w-px bg-border md:left-[11px]" />
      <motion.div
        style={{ scaleY }}
        className="absolute left-[7px] top-2 h-full w-px origin-top bg-gradient-to-b from-accent to-accent-cyan md:left-[11px]"
      />

      <ul className="flex flex-col gap-12">
        {items.map((item) => (
          <motion.li
            key={`${item.title}-${item.subtitle}`}
            variants={fadeInUp}
            initial="hidden"
            whileInView="visible"
            viewport={revealViewport}
            className="relative"
          >
            {/* Node */}
            <span className="absolute -left-8 top-1.5 flex h-4 w-4 items-center justify-center md:-left-10">
              <span className="h-3.5 w-3.5 rounded-full border-2 border-accent-cyan bg-background shadow-glow" />
            </span>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-lg font-semibold md:text-xl">
                  {item.title}
                </h3>
                <span className="text-xs font-medium uppercase tracking-wider text-accent-cyan">
                  {item.period}
                </span>
              </div>
              <p className="text-sm text-muted">
                {item.subtitle}
                {item.location ? ` · ${item.location}` : ""}
              </p>

              {item.points && (
                <ul className="mt-3 flex flex-col gap-2">
                  {item.points.map((point) => (
                    <li
                      key={point.slice(0, 24)}
                      className="flex gap-2 text-sm leading-relaxed text-muted"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                      {point}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </motion.li>
        ))}
      </ul>
    </div>
  );
}
