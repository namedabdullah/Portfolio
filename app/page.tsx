import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { GlassCard } from "@/components/ui/GlassCard";
import { GradientBorder } from "@/components/ui/GradientBorder";
import { TiltCard } from "@/components/ui/TiltCard";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";
import { AvailabilityBadge } from "@/components/shared/AvailabilityBadge";
import { siteConfig } from "@/constants/site";

/**
 * Phase 1 placeholder — verifies global chrome (navbar, loader, scroll
 * progress, cursor glow, back-to-top) and the interaction primitives.
 * Stub sections carry the real nav anchor ids so navigation is fully testable.
 * Real sections (Hero, About, ...) replace these from Phase 2 onward.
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
      <Section id="home" className="min-h-screen bg-grid pt-28">
        <div className="flex flex-col gap-10">
          <AvailabilityBadge />
          <SectionTitle
            eyebrow="Foundation ready"
            title={siteConfig.name}
            lead={siteConfig.description}
          />

          <p className="text-2xl font-semibold md:text-3xl">
            <span className="text-gradient">{siteConfig.tagline}</span>
          </p>

          <div className="flex flex-wrap gap-4">
            <MagneticButton>
              <span className="rounded-full bg-gradient-to-r from-accent to-accent-cyan px-6 py-3 text-sm font-semibold text-white shadow-glow">
                Magnetic Button
              </span>
            </MagneticButton>
            <MagneticButton>
              <span className="rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-medium backdrop-blur-xl">
                Secondary
              </span>
            </MagneticButton>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <TiltCard>
              <GlassCard className="p-8">
                <h3 className="text-lg font-semibold">TiltCard + GlassCard</h3>
                <p className="mt-2 text-sm text-muted">
                  Hover to tilt. Glassmorphism surface with blur and soft shadow.
                </p>
              </GlassCard>
            </TiltCard>

            <GradientBorder>
              <div className="p-8">
                <h3 className="text-lg font-semibold">GradientBorder</h3>
                <p className="mt-2 text-sm text-muted">
                  Accent gradient hairline wrapping an inner surface.
                </p>
              </div>
            </GradientBorder>
          </div>
        </div>
      </Section>

      {STUBS.map((stub) => (
        <Section key={stub.id} id={stub.id} className="min-h-[70vh]">
          <Reveal>
            <SectionTitle
              eyebrow="Phase 1 stub"
              title={stub.label}
              lead="Scroll-reveal + nav active-state placeholder. Real content lands in Phase 2+."
            />
          </Reveal>
        </Section>
      ))}
    </main>
  );
}
