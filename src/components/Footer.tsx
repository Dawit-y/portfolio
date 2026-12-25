import { profile } from "@/data";

const Footer = () => (
  <footer className="border-t border-border/40">
    <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-8 text-muted-foreground sm:px-8">
      <p>
        © {new Date().getFullYear()} {profile.name}
      </p>
      <ul className="flex gap-6">
        <li>
          <a
            className="underline-offset-4 hover:underline"
            href={profile.github}
          >
            GitHub
          </a>
        </li>
        <li>
          <a
            className="underline-offset-4 hover:underline"
            href={profile.linkedin}
          >
            LinkedIn
          </a>
        </li>
      </ul>
    </div>
  </footer>
);

export default Footer;
