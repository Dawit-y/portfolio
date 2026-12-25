import Section from "@/components/Section";
import { skills } from "@/data";

const Skills = () => (
  <Section id="skills" title="Skills">
    <dl className="divide-y divide-border/40 border-y border-border/40">
      {skills.map(({ group, items }) => (
        <div
          key={group}
          className="grid gap-x-8 gap-y-1 py-5 sm:grid-cols-[12rem_minmax(0,1fr)]"
        >
          <dt className="hand text-xl">{group}</dt>
          <dd className="text-lg leading-relaxed">{items.join(", ")}</dd>
        </div>
      ))}
    </dl>
  </Section>
);

export default Skills;
