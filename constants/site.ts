/** Central site configuration — single source of truth for identity & links. */
export const siteConfig = {
  name: "Abdullah Naeem",
  role: "Software Engineer",
  tagline: "Building AI-powered software experiences.",
  description:
    "Software Engineer focused on Artificial Intelligence, Full Stack Development, Mobile Applications, and Intelligent Systems.",
  location: "Lahore, Pakistan",
  url: "https://abdullahnaeem.dev",
  email: "abdullah.naeem.10.04@gmail.com",
  resumeUrl: "/images/Resume.pdf",
  resumePreview: "/images/Resume-Preview.png",
  socials: {
    github: "https://github.com/namedabdullah",
    linkedin: "https://www.linkedin.com/in/abdullah-naeem-749636288/",
  },
  university: "COMSATS University Islamabad — Lahore Campus",
  keywords: [
    "Abdullah Naeem",
    "Software Engineer",
    "AI Developer",
    "Full Stack Developer",
    "Machine Learning",
    "LLM",
    "RAG",
    "Knowledge Graphs",
    "Next.js",
    "React",
    "React Native",
    "Python",
    "Lahore",
    "Pakistan",
  ],
} as const;

/** Primary navigation — used by navbar and footer. */
export const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
] as const;
