"use client";

import { motion } from "framer-motion";
import { interests } from "@/constants/interests";
import { revealViewport, scaleIn, staggerContainer } from "@/lib/motion";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";

export function Interests() {
  return (
    <Section id="interests">
      <SectionTitle
        eyebrow="Interests"
        title="What I'm exploring."
        align="center"
        className="mx-auto items-center"
      />

      <motion.ul
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-12 flex flex-wrap justify-center gap-3"
      >
        {interests.map((interest) => (
          <motion.li key={interest} variants={scaleIn} whileHover={{ y: -3 }}>
            <span className="inline-flex items-center rounded-full border border-border bg-surface/60 px-5 py-2.5 text-sm font-medium text-foreground backdrop-blur-xl transition-colors hover:border-accent/50 hover:bg-accent-soft">
              {interest}
            </span>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  );
}
