import Section from "@/components/Section";
import { certificates, education } from "@/data";

const Education = () => (
  <Section id="education" title="Education">
    <div className="grid gap-x-8 gap-y-2 sm:grid-cols-[minmax(0,1fr)_auto]">
      <div>
        <h3 className="text-2xl leading-snug">{education.degree}</h3>
        <p className="mt-1 font-medium">{education.school}</p>
      </div>
      <p className="text-muted-foreground sm:pt-1.5">{education.period}</p>
    </div>
    <h3 className="mt-12 text-2xl">Certificates</h3>
    <ul className="mt-3 space-y-2">
      {certificates.map(({ name, href }) => (
        <li key={name}>
          <a
            href={href}
            className="inline-block py-1 text-lg underline decoration-muted-foreground/70 underline-offset-4 hover:decoration-foreground"
          >
            {name}
          </a>
        </li>
      ))}
    </ul>
  </Section>
);

export default Education;
