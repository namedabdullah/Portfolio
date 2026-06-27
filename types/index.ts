import type { LucideIcon } from "lucide-react";

/** A single technology/skill entry. */
export interface Skill {
  name: string;
  icon?: LucideIcon;
}

/** A grouped category of skills (Programming, Frontend, AI, ...). */
export interface SkillCategory {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
}

/** Featured project shown as a card + detail view. */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
  caseStudy?: {
    problem: string;
    solution: string;
    architecture: string;
    challenges: string;
    lessons: string;
    screenshots: string[];
  };
}

/** Timeline entry for experience or education. */
export interface TimelineItem {
  title: string;
  subtitle: string;
  period: string;
  location?: string;
  points?: string[];
}

/** Animated statistic card. */
export interface Stat {
  value: string;
  label: string;
}
