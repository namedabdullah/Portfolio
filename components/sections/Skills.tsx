"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/constants/skills";
import { fadeInUp, revealViewport, scaleIn, staggerContainer } from "@/lib/motion";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { TiltCard } from "@/components/ui/TiltCard";

export function Skills() {
  return (
    <Section id="skills">
      <SectionTitle
        eyebrow="Skills"
        title="A full-stack, AI-first toolkit."
        lead="The technologies I reach for across the stack — from intelligent systems to the interfaces that surface them."
      />

      <motion.div
        variants={staggerContainer(0.08)}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
      >
        {skillCategories.map((category) => {
          const Icon = category.icon;
          return (
            <motion.div key={category.title} variants={scaleIn}>
              <TiltCard max={5} className="h-full">
                <GlassCard className="group h-full p-6 transition-colors hover:border-border-strong">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-border bg-surface-2 text-accent-cyan transition-colors group-hover:border-accent/40">
                      <Icon className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-semibold">{category.title}</h3>
                  </div>

                  <motion.ul
                    variants={staggerContainer(0.04)}
                    className="mt-5 flex flex-wrap gap-2"
                  >
                    {category.skills.map((skill) => (
                      <motion.li
                        key={skill.name}
                        variants={fadeInUp}
                        className="rounded-lg border border-border bg-surface-2/60 px-2.5 py-1.5 text-sm text-muted transition-colors hover:border-accent/40 hover:text-foreground"
                      >
                        {skill.name}
                      </motion.li>
                    ))}
                  </motion.ul>
                </GlassCard>
              </TiltCard>
            </motion.div>
          );
        })}
      </motion.div>
    </Section>
  );
}
