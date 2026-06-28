"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, Download, FolderGit2 } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { fadeInUp, staggerContainer } from "@/lib/motion";
import { Container } from "@/components/shared/Container";
import { AvailabilityBadge } from "@/components/shared/AvailabilityBadge";
import { SocialLinks } from "@/components/shared/SocialLinks";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { buttonVariants } from "@/components/ui/Button";
import { HeroBackground } from "./hero/HeroBackground";
import { RotatingTitle } from "./hero/RotatingTitle";

export function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-24"
    >
      <HeroBackground />

      <Container>
        <motion.div
          variants={staggerContainer(0.12, 0.2)}
          initial="hidden"
          animate="visible"
          className="flex max-w-4xl flex-col gap-7"
        >
          <motion.div variants={fadeInUp}>
            <AvailabilityBadge />
          </motion.div>

          <motion.h1
            variants={fadeInUp}
            className="text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl"
          >
            {siteConfig.name}
          </motion.h1>

          <motion.div
            variants={fadeInUp}
            className="text-3xl font-bold leading-tight sm:text-4xl md:text-5xl"
          >
            <RotatingTitle />
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="max-w-2xl text-pretty text-base text-muted sm:text-lg"
          >
            I enjoy building intelligent applications that combine AI, scalable
            backend systems, and intuitive user experiences.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <MagneticButton>
              <Link
                href="#projects"
                className={buttonVariants({ variant: "primary", size: "lg" })}
              >
                <FolderGit2 className="h-4 w-4" />
                View Projects
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href={siteConfig.resumeUrl}
                className={buttonVariants({ variant: "secondary", size: "lg" })}
              >
                <Download className="h-4 w-4" />
                Download Resume
              </Link>
            </MagneticButton>

            <MagneticButton>
              <Link
                href="#contact"
                className={buttonVariants({ variant: "ghost", size: "lg" })}
              >
                Let&apos;s Connect →
              </Link>
            </MagneticButton>
          </motion.div>

          <motion.div variants={fadeInUp} className="pt-2">
            <SocialLinks />
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll cue */}
      <motion.div
        aria-hidden
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <ArrowDown className="h-5 w-5" />
      </motion.div>
    </section>
  );
}
