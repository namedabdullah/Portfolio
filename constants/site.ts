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
  resumeUrl: "/resume.pdf",
  resumePreview: "/resume-preview.svg",
  socials: {
    github: "https://github.com/namedabdullah",
    linkedin: "https://www.linkedin.com/in/abdullah-naeem-749636288/",
  },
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
