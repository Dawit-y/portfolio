import type { ReactNode } from "react";

type SectionProps = { id: string; title: string; children: ReactNode };

/** A notebook entry: the title sits in the page margin, the content beside it. */
const Section = ({ id, title, children }: SectionProps) => (
  <section
    id={id}
    aria-labelledby={`${id}-title`}
    className="grid gap-8 py-14 lg:grid-cols-[var(--margin-col)_minmax(0,1fr)] lg:gap-x-14 lg:py-20"
  >
    <h2
      id={`${id}-title`}
      className="self-start text-3xl leading-tight lg:sticky lg:top-24"
    >
      {title}
    </h2>
    <div className="min-w-0">{children}</div>
  </section>
);

export default Section;
