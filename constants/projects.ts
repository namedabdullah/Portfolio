import type { Project } from "@/types";

/** Featured projects with case-study detail. */
export const projects: Project[] = [
  {
    slug: "learning-sampai",
    title: "Learning SAMpai",
    summary:
      "AI-powered personalized learning platform with context-aware academic assistance.",
    description:
      "An AI-powered personalized learning platform that delivers context-aware academic assistance, adaptive quizzes, collaborative learning, and semantic search using Retrieval-Augmented Generation (RAG), LLMs, Vector Databases, and Knowledge Graphs.",
    tech: [
      "React",
      "React Native",
      "MERN",
      "RAG",
      "LLMs",
      "Embeddings",
      "Vector Database",
      "Graph Database",
      "NLP",
    ],
    image: "/images/projects/learning-sampai.svg",
    github: "",
    demo: "",
    caseStudy: {
      problem:
        "Students lack personalized, context-aware support that adapts to their material and pace. Generic chatbots hallucinate and ignore course-specific content.",
      solution:
        "A RAG-driven tutor that grounds answers in the student's own materials, generates adaptive quizzes, enables collaborative study, and offers semantic search over a knowledge base — combining LLMs, embeddings, vector search, and a knowledge graph.",
      architecture:
        "MERN stack with a React Native companion app. A retrieval layer embeds course content into a vector database; a knowledge graph captures concept relationships. An LLM orchestration layer composes grounded responses with citations.",
      challenges:
        "Keeping retrieval relevant across mixed media, controlling hallucination, and orchestrating multi-step reasoning while keeping latency acceptable on mobile.",
      lessons:
        "Grounding and evaluation matter more than model size. Investing in retrieval quality and a clean evaluation loop produced the biggest gains in answer reliability.",
      screenshots: [],
    },
  },
  {
    slug: "vital",
    title: "Vital",
    summary:
      "Cross-platform healthcare app with AI insights, reminders, and gamification.",
    description:
      "Cross-platform healthcare mobile application featuring AI-powered insights, medication reminders, gamification, and Firebase integration.",
    tech: ["Flutter", "Firebase", "AI"],
    image: "/images/projects/vital.svg",
    github: "",
    demo: "",
    caseStudy: {
      problem:
        "People struggle to stay consistent with medication and healthy habits, and rarely get meaningful feedback on their health data.",
      solution:
        "A cross-platform app that delivers AI-powered insights, smart medication reminders, and gamified habit-building, backed by realtime Firebase sync.",
      architecture:
        "Flutter front end targeting iOS and Android, Firebase for auth, Firestore, and notifications. An AI layer surfaces personalized insights from logged health data.",
      challenges:
        "Reliable scheduled reminders across platforms, offline-first data sync, and presenting AI insights that feel trustworthy and actionable.",
      lessons:
        "Gamification only works when it reinforces genuinely useful behavior. Tight, reliable notifications drove far more engagement than visual polish.",
      screenshots: [],
    },
  },
  {
    slug: "sneakervault",
    title: "SneakerVault",
    summary: "Social platform for sneaker collectors.",
    description:
      "Social platform for sneaker collectors featuring collections, profiles, social interactions, and news.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    image: "/images/projects/sneakervault.svg",
    github: "",
    demo: "",
    caseStudy: {
      problem:
        "Sneaker collectors lack a dedicated space to showcase collections, connect with other enthusiasts, and stay on top of releases.",
      solution:
        "A MERN social platform with rich collection management, profiles, social interactions, and a curated news feed.",
      architecture:
        "MongoDB + Express + React + Node.js (MERN). REST API for collections, social graph, and feeds, with a React front end.",
      challenges:
        "Modeling the social graph and collection data cleanly, and keeping feeds responsive as interactions grow.",
      lessons:
        "Designing the data model around the social interactions up front saved significant rework as features expanded.",
      screenshots: [],
    },
  },
];

/** Unique tech tags across all projects — used for the project filter. */
export const projectFilters = Array.from(
  new Set(projects.flatMap((p) => p.tech)),
).sort();
