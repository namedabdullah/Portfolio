import { education } from "@/constants/experience";
import { Section } from "@/components/shared/Section";
import { SectionTitle } from "@/components/shared/SectionTitle";
import { Timeline } from "@/components/shared/Timeline";

export function Education() {
  return (
    <Section id="education">
      <SectionTitle eyebrow="Education" title="Foundations." />
      <Timeline items={education} />
    </Section>
  );
}
