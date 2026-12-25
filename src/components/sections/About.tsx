import Section from "@/components/Section";

const About = () => (
  <Section id="about" title="About">
    <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed">
      <p>
        I’m a software engineer specializing in full-stack development, with
        three years of experience building, integrating and maintaining web
        applications and enterprise software. I hold a degree in computer
        science and engineering from Adama Science and Technology University.
      </p>
      <p>
        My work has ranged from business applications to large enterprise
        systems built on microservices. Alongside application code, I have
        growing hands-on experience with DevOps: containers and orchestration,
        CI/CD pipelines and deployment environments.
      </p>
      <p>
        I like understanding how a whole system fits together, from its
        architecture and APIs to its databases, infrastructure and deployment.
        I’m open to meeting other engineers and to joining teams with hard
        problems to solve.
      </p>
    </div>
  </Section>
);

export default About;
