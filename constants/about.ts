import type { Stat } from "@/types";

/** Intro paragraphs for the About section. */
export const aboutParagraphs = [
  "I'm a Computer Science student at COMSATS University Islamabad (Lahore Campus), graduating in 2026, with a deep focus on Artificial Intelligence and building complete software systems — not just interfaces.",
  "I love turning real-world problems into intelligent products: pairing Large Language Models with retrieval pipelines, knowledge graphs, and scalable backends, then wrapping it all in interfaces people actually enjoy using.",
];

/** Topics surfaced as inline highlights in the About section. */
export const aboutFocus = [
  "LLMs",
  "Generative AI",
  "Agentic AI",
  "AI Evaluations",
  "Backend Systems",
  "Cloud Technologies",
  "RAG Pipelines",
  "Knowledge Graphs",
  "Prompt Engineering",
];

/** Animated statistic cards. `value` is parsed by the counter (number + suffix). */
export const stats: Stat[] = [
  { value: "3+", label: "Major Projects" },
  { value: "20+", label: "Technologies" },
  { value: "1", label: "Professional Experience" },
  { value: "2026", label: "Computer Science Graduate" },
];
