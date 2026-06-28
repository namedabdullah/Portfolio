"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, FileText } from "lucide-react";
import type { Project } from "@/types";
import { EASE_OUT } from "@/lib/motion";
import { GithubIcon } from "@/components/ui/icons/BrandIcons";
import { Chip } from "@/components/ui/Chip";
import { BLUR_DATA_URL } from "@/lib/images";

export function ProjectCard({
  project,
  onOpenCaseStudy,
}: {
  project: Project;
  onOpenCaseStudy: (project: Project) => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.32, ease: EASE_OUT }}
      whileHover={{ y: -6, transition: { type: "spring", stiffness: 300, damping: 24 } }}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface/60 shadow-soft backdrop-blur-xl transition-colors hover:border-border-strong"
    >
      {/* Image */}
      <button
        type="button"
        onClick={() => onOpenCaseStudy(project)}
        className="relative aspect-[16/10] overflow-hidden"
        aria-label={`Open ${project.title} case study`}
      >
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          placeholder="blur"
          blurDataURL={BLUR_DATA_URL}
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent opacity-60" />
      </button>

      {/* Body */}
      <div className="flex flex-1 flex-col gap-4 p-6">
        <div className="flex flex-col gap-2">
          <h3 className="text-xl font-semibold tracking-tight">
            {project.title}
          </h3>
          <p className="text-sm leading-relaxed text-muted">
            {project.summary}
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((tech) => (
            <Chip key={tech}>{tech}</Chip>
          ))}
          {project.tech.length > 5 && (
            <Chip>+{project.tech.length - 5}</Chip>
          )}
        </div>

        {/* Actions */}
        <div className="mt-auto flex items-center gap-4 pt-2 text-sm">
          <button
            type="button"
            onClick={() => onOpenCaseStudy(project)}
            className="inline-flex items-center gap-1.5 font-medium text-foreground transition-colors hover:text-accent-cyan"
          >
            <FileText className="h-4 w-4" />
            Case Study
          </button>

          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
            >
              <GithubIcon className="h-4 w-4" />
              Code
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-muted transition-colors hover:text-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              Demo
            </a>
          )}

          <ArrowUpRight className="ml-auto h-4 w-4 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-cyan" />
        </div>
      </div>
    </motion.article>
  );
}
