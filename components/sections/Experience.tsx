import { experience } from "@/constants/experience";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Timeline } from "@/components/shared/Timeline";

export function Experience() {
  return (
    <Section id="experience">
      <SectionTitle
        eyebrow="Experience"
        title="Where I've shipped real work."
      />
      <Timeline items={experience} />
    </Section>
  );
}
