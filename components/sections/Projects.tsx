"use client";

import { useMemo, useState } from "react";
import dynamic from "next/dynamic";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import type { Project } from "@/types";
import { projectFilters, projects } from "@/constants/projects";
import { EASE_OUT, revealViewport } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { ProjectCard } from "./projects/ProjectCard";

// Modal only renders on user interaction — load it on demand.
const ProjectModal = dynamic(() =>
  import("./projects/ProjectModal").then((m) => m.ProjectModal),
);

export function Projects() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const [active, setActive] = useState<Project | null>(null);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesFilter = !filter || p.tech.includes(filter);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tech.some((t) => t.toLowerCase().includes(q));
      return matchesFilter && matchesQuery;
    });
  }, [query, filter]);

  return (
    <Section id="projects">
      <SectionTitle
        eyebrow="Projects"
        title="Selected work."
        lead="Complete systems — from AI tutors to healthcare apps — not just front ends."
      />

      {/* Controls */}
      <div className="mt-10 flex flex-col gap-5">
        <div className="relative max-w-md">
          <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects or tech…"
            aria-label="Search projects"
            className="w-full rounded-full border border-border bg-surface/60 py-2.5 pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground backdrop-blur-xl transition-colors focus:border-accent/50 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <FilterPill active={filter === null} onClick={() => setFilter(null)}>
            All
          </FilterPill>
          {projectFilters.map((tech) => (
            <FilterPill
              key={tech}
              active={filter === tech}
              onClick={() => setFilter(filter === tech ? null : tech)}
            >
              {tech}
            </FilterPill>
          ))}
        </div>
      </div>

      {/* Grid */}
      <motion.div
        layout
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={revealViewport}
        transition={{ duration: 0.5, ease: EASE_OUT }}
        className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
      >
        <AnimatePresence mode="popLayout">
          {filtered.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              onOpenCaseStudy={setActive}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <p className="mt-10 text-center text-sm text-muted-foreground">
          No projects match your search.
        </p>
      )}

      <AnimatePresence>
        {active && (
          <ProjectModal project={active} onClose={() => setActive(null)} />
        )}
      </AnimatePresence>
    </Section>
  );
}

function FilterPill({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors",
        active
          ? "border-accent/50 bg-accent-soft text-foreground"
          : "border-border bg-surface/40 text-muted hover:border-border-strong hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}
