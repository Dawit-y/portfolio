import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/BrandIcons";
import Section from "@/components/Section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { featuredProjects, moreProjects, type Project } from "@/data";
import { cn } from "@/lib/utils";

const ProjectLink = ({ project }: { project: Project }) => {
  const live = project.link.kind === "live";
  return (
    <Button asChild variant="outline" className="justify-self-start">
      <a href={project.link.href}>
        {live ? <ExternalLink /> : <GithubIcon />}
        {live ? "Visit site" : "View code"}
        <span className="sr-only"> for {project.title}</span>
      </a>
    </Button>
  );
};

const Tech = ({ items }: { items: string[] }) => (
  <ul className="flex flex-wrap gap-2" aria-label="Built with">
    {items.map((item) => (
      <li key={item}>
        <Badge variant="secondary" className="text-sm font-normal">
          {item}
        </Badge>
      </li>
    ))}
  </ul>
);

const Projects = () => (
  <Section id="projects" title="Projects">
    <div className="grid gap-x-8 gap-y-16 sm:grid-cols-2">
      {featuredProjects.map((project, index) => (
        <article
          key={project.title}
          className={cn("flex flex-col", index === 0 && "sm:col-span-2")}
        >
          <img
            src={project.image}
            width={1280}
            height={606}
            loading="lazy"
            alt={`Screenshot of ${project.title}`}
            className="w-full border border-border/50 bg-card"
          />
          <h3
            className={cn(
              "mt-5 leading-snug",
              index === 0 ? "text-3xl" : "text-2xl",
            )}
          >
            {project.title}
          </h3>
          <p className="mt-2 mb-5 max-w-[65ch] leading-relaxed text-muted-foreground">
            {project.description}
          </p>
          <Tech items={project.tech} />
          <div className="mt-5">
            <ProjectLink project={project} />
          </div>
        </article>
      ))}
    </div>

    <h3 className="mt-20 text-2xl">More projects</h3>
    <ul className="mt-4 divide-y divide-border/40 border-y border-border/40">
      {moreProjects.map((project) => (
        <li
          key={project.title}
          className="grid items-center gap-x-6 gap-y-4 py-6 sm:grid-cols-[10rem_minmax(0,1fr)_auto]"
        >
          <img
            src={project.image}
            width={1280}
            height={606}
            loading="lazy"
            alt={`Screenshot of ${project.title}`}
            className="hidden border border-border/50 bg-card sm:block"
          />
          <div>
            <h4 className="hand text-xl">{project.title}</h4>
            <p className="mt-1 mb-3 leading-relaxed text-muted-foreground">
              {project.description}
            </p>
            <Tech items={project.tech} />
          </div>
          <ProjectLink project={project} />
        </li>
      ))}
    </ul>
  </Section>
);

export default Projects;
