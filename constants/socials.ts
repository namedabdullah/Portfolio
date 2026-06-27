import { Mail } from "lucide-react";
import type { ComponentType, SVGProps } from "react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons/BrandIcons";
import { siteConfig } from "./site";

/** Icon component accepting SVG props (covers both Lucide and our brand SVGs). */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface SocialLink {
  label: string;
  href: string;
  icon: IconComponent;
}

/** Social links rendered in the hero, contact, and footer. */
export const socialLinks: SocialLink[] = [
  {
    label: "GitHub",
    href: siteConfig.socials.github,
    icon: GithubIcon,
  },
  {
    label: "LinkedIn",
    href: siteConfig.socials.linkedin,
    icon: LinkedinIcon,
  },
  {
    label: "Email",
    href: `mailto:${siteConfig.email}`,
    icon: Mail,
  },
];

/** Rotating role titles shown in the hero. */
export const heroTitles = [
  "Software Engineer",
  "AI Developer",
  "Full Stack Engineer",
  "React Native Developer",
  "LLM Enthusiast",
] as const;
