"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { aboutFocus, aboutParagraphs, stats } from "@/constants/about";
import { fadeInUp, revealViewport, staggerContainer } from "@/lib/motion";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GradientBorder } from "@/components/ui/GradientBorder";
import { GlassCard } from "@/components/ui/GlassCard";
import { Counter } from "@/components/ui/Counter";
import { Chip } from "@/components/ui/Chip";
import { BLUR_DATA_URL } from "@/lib/images";
import { GithubHeatmap } from "./GithubHeatmap";

/** Splits "3+" / "2026" into its numeric target and a trailing suffix. */
function parseStat(value: string) {
  const match = value.match(/^(\d+)(.*)$/);
  return match
    ? { to: Number(match[1]), suffix: match[2] }
    : { to: 0, suffix: value };
}

export function About() {
  return (
    <Section id="about">
      <SectionTitle eyebrow="About" title="Engineer, not just a coder." />

      <div className="mt-14 grid items-start gap-10 lg:grid-cols-[0.8fr_1fr]">
        {/* Portrait */}
        <motion.div
          variants={fadeInUp}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
        >
          <GradientBorder>
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl">
              <Image
                src="/images/me.jpeg"
                alt="Portrait of Abdullah Naeem"
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
                className="object-cover"
              />
            </div>
          </GradientBorder>
        </motion.div>

        {/* Text + focus chips */}
        <motion.div
          variants={staggerContainer(0.12)}
          initial="hidden"
          whileInView="visible"
          viewport={revealViewport}
          className="flex flex-col gap-6"
        >
          {aboutParagraphs.map((p) => (
            <motion.p
              key={p.slice(0, 24)}
              variants={fadeInUp}
              className="text-pretty text-base leading-relaxed text-muted md:text-lg"
            >
              {p}
            </motion.p>
          ))}

          <motion.div variants={fadeInUp} className="flex flex-wrap gap-2 pt-1">
            {aboutFocus.map((focus) => (
              <Chip key={focus}>{focus}</Chip>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Stats */}
      <motion.div
        variants={staggerContainer(0.1)}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4"
      >
        {stats.map((stat) => {
          const { to, suffix } = parseStat(stat.value);
          return (
            <motion.div key={stat.label} variants={fadeInUp}>
              <GlassCard className="h-full p-6">
                <div className="text-4xl font-bold tracking-tight md:text-5xl">
                  <span className="text-gradient">
                    <Counter to={to} />
                    {suffix}
                  </span>
                </div>
                <p className="mt-2 text-sm text-muted">{stat.label}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      {/* GitHub activity */}
      <div className="mt-6">
        <GithubHeatmap />
      </div>
    </Section>
  );
}
