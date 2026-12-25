import Section from "@/components/Section";
import { experience } from "@/data";

const Experience = () => (
  <Section id="experience" title="Experience">
    <ol className="space-y-12">
      {experience.map((job) => (
        <li
          key={job.company}
          className="grid gap-x-8 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]"
        >
          <div>
            <h3 className="text-2xl leading-snug">{job.company}</h3>
            <p className="mt-1 font-medium">{job.role}</p>
          </div>
          <p className="text-muted-foreground sm:pt-1.5">{job.period}</p>
          <ul className="mt-1 max-w-[65ch] list-disc space-y-1.5 pl-5 leading-relaxed text-muted-foreground sm:col-span-2">
            {job.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  </Section>
);

export default Experience;
