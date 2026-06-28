"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Download, Eye } from "lucide-react";
import { siteConfig } from "@/constants/site";
import { fadeInUp, revealViewport } from "@/lib/motion";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GradientBorder } from "@/components/ui/GradientBorder";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { buttonVariants } from "@/components/ui/Button";
import { BLUR_DATA_URL } from "@/lib/images";

export function Resume() {
  return (
    <Section id="resume">
      <SectionTitle
        eyebrow="Resume"
        title="The one-page version."
        align="center"
        className="mx-auto items-center"
      />

      <motion.div
        variants={fadeInUp}
        initial="hidden"
        whileInView="visible"
        viewport={revealViewport}
        className="mx-auto mt-12 max-w-2xl"
      >
        <TiltCard max={6}>
          <GradientBorder className="shadow-glow">
            <div className="flex flex-col items-center gap-6 p-6 md:p-8">
              <a
                href={siteConfig.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block w-full overflow-hidden rounded-xl border border-border"
                aria-label="Open resume preview"
              >
                <Image
                  src={siteConfig.resumePreview}
                  alt="Preview of Abdullah Naeem's resume"
                  width={632}
                  height={896}
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                  className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.02]"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
              </a>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <MagneticButton>
                  <a
                    href={siteConfig.resumeUrl}
                    download
                    className={buttonVariants({ variant: "primary", size: "lg" })}
                  >
                    <Download className="h-4 w-4" />
                    Download Resume
                  </a>
                </MagneticButton>
                <MagneticButton>
                  <a
                    href={siteConfig.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={buttonVariants({ variant: "secondary", size: "lg" })}
                  >
                    <Eye className="h-4 w-4" />
                    View Resume
                  </a>
                </MagneticButton>
              </div>
            </div>
          </GradientBorder>
        </TiltCard>
      </motion.div>
    </Section>
  );
}
