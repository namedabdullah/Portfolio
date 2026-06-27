import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Reveal } from "@/components/ui/Reveal";
import { Hero } from "@/components/sections/Hero";

/**
 * Phase 2 — real Hero is live. Remaining sections are stubs carrying the
 * real nav anchor ids so navigation stays fully functional until Phase 3.
 */
const STUBS = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "resume", label: "Resume" },
  { id: "contact", label: "Contact" },
];

export default function Home() {
  return (
    <main>
      <Hero />

      {STUBS.map((stub) => (
        <Section key={stub.id} id={stub.id} className="min-h-[70vh]">
          <Reveal>
            <SectionTitle
              eyebrow="Coming in Phase 3"
              title={stub.label}
              lead="Scroll-reveal + nav active-state placeholder. Real content lands next."
            />
          </Reveal>
        </Section>
      ))}
    </main>
  );
}
