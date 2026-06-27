"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ExternalLink, X } from "lucide-react";
import type { Project } from "@/types";
import { GithubIcon } from "@/components/ui/icons/BrandIcons";
import { Chip } from "@/components/ui/Chip";
import { buttonVariants } from "@/components/ui/Button";

const FIELDS: { key: keyof NonNullable<Project["caseStudy"]>; label: string }[] =
  [
    { key: "problem", label: "Problem" },
    { key: "solution", label: "Solution" },
    { key: "architecture", label: "Architecture" },
    { key: "challenges", label: "Challenges" },
    { key: "lessons", label: "Lessons Learned" },
  ];

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center overflow-y-auto p-4 md:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} case study`}
        >
          {/* Backdrop */}
          <button
            type="button"
            aria-label="Close"
            onClick={onClose}
            className="fixed inset-0 -z-10 cursor-default bg-black/70 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ type: "spring", stiffness: 260, damping: 26 }}
            className="relative my-4 w-full max-w-3xl overflow-hidden rounded-2xl border border-border-strong bg-surface shadow-soft"
          >
            {/* Header image */}
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={project.image}
                alt={`${project.title} preview`}
                fill
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background/70 text-foreground backdrop-blur-xl transition-colors hover:border-border-strong"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex flex-col gap-6 p-6 md:p-8">
              <div className="flex flex-col gap-2">
                <h2 className="text-2xl font-bold tracking-tight md:text-3xl">
                  {project.title}
                </h2>
                <p className="text-sm leading-relaxed text-muted md:text-base">
                  {project.description}
                </p>
              </div>

              {/* Tech stack */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  Tech Stack
                </h3>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech.map((tech) => (
                    <Chip key={tech}>{tech}</Chip>
                  ))}
                </div>
              </div>

              {/* Case study fields */}
              {project.caseStudy &&
                FIELDS.map((field) => (
                  <div key={field.key} className="flex flex-col gap-2">
                    <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                      {field.label}
                    </h3>
                    <p className="text-sm leading-relaxed text-muted">
                      {project.caseStudy![field.key] as string}
                    </p>
                  </div>
                ))}

              {/* Screenshots */}
              <div className="flex flex-col gap-2">
                <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-accent-cyan">
                  Screenshots
                </h3>
                {project.caseStudy && project.caseStudy.screenshots.length > 0 ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {project.caseStudy.screenshots.map((src) => (
                      <div
                        key={src}
                        className="relative aspect-video overflow-hidden rounded-xl border border-border"
                      >
                        <Image
                          src={src}
                          alt={`${project.title} screenshot`}
                          fill
                          sizes="(max-width: 768px) 100vw, 360px"
                          className="object-cover"
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="rounded-xl border border-dashed border-border bg-surface-2/50 px-4 py-6 text-center text-sm text-muted-foreground">
                    Screenshots coming soon.
                  </p>
                )}
              </div>

              {/* Links */}
              {(project.github || project.demo) && (
                <div className="flex flex-wrap gap-3 pt-2">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "secondary" })}
                    >
                      <GithubIcon className="h-4 w-4" />
                      View Code
                    </a>
                  )}
                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={buttonVariants({ variant: "primary" })}
                    >
                      <ExternalLink className="h-4 w-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
