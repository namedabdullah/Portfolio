import {
  AppWindow,
  BrainCircuit,
  Code2,
  Database,
  Server,
  Smartphone,
  Wrench,
} from "lucide-react";
import type { SkillCategory } from "@/types";

/** Skill groups, each animating individually in the Skills section. */
export const skillCategories: SkillCategory[] = [
  {
    title: "Programming",
    icon: Code2,
    skills: [
      { name: "Python" },
      { name: "JavaScript" },
      { name: "TypeScript" },
      { name: "Java" },
      { name: "C++" },
    ],
  },
  {
    title: "Frontend",
    icon: AppWindow,
    skills: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Tailwind CSS" },
      { name: "HTML" },
      { name: "CSS" },
    ],
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: [{ name: "React Native" }, { name: "Flutter" }],
  },
  {
    title: "Backend",
    icon: Server,
    skills: [
      { name: "Node.js" },
      { name: "Express" },
      { name: "Django" },
      { name: "FastAPI" },
      { name: "REST APIs" },
    ],
  },
  {
    title: "AI",
    icon: BrainCircuit,
    skills: [
      { name: "LLMs" },
      { name: "Prompt Engineering" },
      { name: "RAG" },
      { name: "Knowledge Graphs" },
      { name: "Embeddings" },
      { name: "AI Integrations" },
      { name: "Machine Learning" },
      { name: "Computer Vision" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      { name: "MongoDB" },
      { name: "SQL" },
      { name: "PostgreSQL" },
      { name: "Neo4j" },
      { name: "Qdrant" },
    ],
  },
  {
    title: "Tools",
    icon: Wrench,
    skills: [
      { name: "Docker" },
      { name: "Git" },
      { name: "GitHub Actions" },
      { name: "Linux" },
      { name: "YAML" },
      { name: "AWS" },
      { name: "Cloud Computing" },
    ],
  },
];
