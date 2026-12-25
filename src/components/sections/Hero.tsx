import { Download, Mail } from "lucide-react";
import cv from "@/assets/Dawit-Yimer-cv.pdf";
import portrait from "@/assets/portrait.webp";
import { GithubIcon, LinkedinIcon } from "@/components/BrandIcons";
import { Button } from "@/components/ui/button";
import { profile } from "@/data";

const Hero = () => (
  <div className="ruled border-b border-border/30">
    <div className="mx-auto grid max-w-6xl items-start gap-x-16 px-5 pt-10 pb-20 sm:px-8 md:grid-cols-[minmax(0,1fr)_18rem] lg:grid-cols-[minmax(0,1fr)_21rem] lg:pt-20">
      <div>
        <h1 className="relative -top-[3px] text-4xl leading-[var(--rule)] text-balance sm:top-2.5 sm:text-5xl sm:leading-[calc(var(--rule)*2)] lg:text-6xl">
          I’m Dawit Yimer, a software engineer in Addis Ababa.
        </h1>
        <p className="hand mt-10 max-w-[34rem] text-xl leading-[var(--rule)] sm:text-2xl sm:leading-[var(--rule)]">
          I build full-stack web applications and enterprise systems, mostly
          with Python, Django, React and Next.js. At LT Ict Solutions I also
          work on the{" "}
          <span className="highlighter">microservices and infrastructure</span>{" "}
          behind them.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-3">
          <Button asChild size="lg" className="text-lg">
            <a href={cv} download="Dawit-Yimer-CV.pdf">
              <Download />
              Download CV
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-lg">
            <a href="#contact">
              <Mail />
              Contact me
            </a>
          </Button>
          <div className="flex gap-1">
            <Button asChild size="icon-lg" variant="ghost">
              <a href={profile.github} aria-label="GitHub profile">
                <GithubIcon className="size-5" />
              </a>
            </Button>
            <Button asChild size="icon-lg" variant="ghost">
              <a href={profile.linkedin} aria-label="LinkedIn profile">
                <LinkedinIcon className="size-5" />
              </a>
            </Button>
          </div>
        </div>
      </div>

      <figure className="mx-auto mt-16 w-full max-w-[17rem] md:mt-4 md:max-w-none">
        <div className="tape relative rotate-[1.5deg] border border-border/40 bg-card p-3 shadow-[0_6px_18px_rgb(0_0_0/0.14)]">
          <img
            src={portrait}
            width={624}
            height={780}
            alt="Dawit Yimer at a desk, with code open on the monitors behind"
            className="aspect-[4/5] w-full object-cover"
          />
        </div>
        <figcaption className="hand mx-auto mt-6 flex w-fit items-end gap-3 bg-background px-3 pb-1 text-xl">
          <svg
            viewBox="0 0 48 44"
            className="h-10 w-11 -translate-y-3"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path
              pathLength={1}
              className="draw"
              d="M44 38C27 40 13 30 11 6M3 15 11 5l9 8"
            />
          </svg>
          That’s me
        </figcaption>
      </figure>
    </div>
  </div>
);

export default Hero;
