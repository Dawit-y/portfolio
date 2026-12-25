import coedit from "@/assets/coedit.webp";
import enguaz from "@/assets/enguaz.webp";
import lms from "@/assets/lms.webp";
import quizer from "@/assets/quizer.webp";
import talker from "@/assets/talker.webp";
import vivp from "@/assets/vivp.webp";

export const profile = {
  name: "Dawit Yimer",
  email: "dawityimer52@gmail.com",
  github: "https://github.com/Dawit-y",
  linkedin: "https://www.linkedin.com/in/dawit-yimer-86414823a/",
};

export const navItems = [
  { name: "About", href: "#about" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Contact", href: "#contact" },
];

export type Project = {
  title: string;
  description: string;
  image: string;
  tech: string[];
  link: { kind: "live" | "code"; href: string };
};

export const featuredProjects: Project[] = [
  {
    title: "Virtual Internship and Volunteering Platform",
    description:
      "Students apply for internships and complete their tasks online, organizations manage postings and applications, and universities follow how their students perform. Payments run through Stripe.",
    image: vivp,
    tech: ["Django REST Framework", "React", "RTK Query", "Stripe", "JWT"],
    link: { kind: "live", href: "https://vivp.netlify.app/" },
  },
  {
    title: "Learning Management System",
    description:
      "People register and take courses, then upgrade to a creator account to build and publish courses of their own.",
    image: lms,
    tech: ["Node.js", "Express", "Prisma", "React", "React Query"],
    link: { kind: "code", href: "https://github.com/Dawit-y/LMS" },
  },
  {
    title: "Talker",
    description:
      "A social network with posts, image sharing, friend requests and chat that updates in real time.",
    image: talker,
    tech: ["Django", "Django Channels", "HTMX", "Tailwind CSS"],
    link: { kind: "code", href: "https://github.com/Dawit-y/talker" },
  },
];

export const moreProjects: Project[] = [
  {
    title: "CoEdit",
    description:
      "A shared text editor in the spirit of Google Docs. Invite people by email and edit the same document at the same time.",
    image: coedit,
    tech: ["Django", "Django Channels", "HTMX"],
    link: {
      kind: "code",
      href: "https://github.com/Dawit-y/googledoc-in-django",
    },
  },
  {
    title: "Quizer",
    description:
      "Teachers create online classrooms, add their students and run timed exams.",
    image: quizer,
    tech: ["Django REST Framework", "React"],
    link: { kind: "code", href: "https://github.com/Dawit-y/quizer_frontend" },
  },
  {
    title: "Enguaz",
    description:
      "Bus ticketing that covers stations, routes and schedules, with tickets sold online.",
    image: enguaz,
    tech: ["Django REST Framework", "React"],
    link: { kind: "code", href: "https://github.com/Dawit-y/enguaz-frontend" },
  },
];

export const experience = [
  {
    role: "Software engineer",
    company: "LT Ict Solutions",
    period: "Aug 2024 to present",
    points: [
      "Building and maintaining a large enterprise project management system with React and Laravel, including its dashboard and reusable interface components.",
      "Developing and integrating services in a microservice architecture, using REST APIs, PostgreSQL, Redis and Apache Kafka.",
      "Working on CI/CD and deployment environments with Docker, Kubernetes, k3s, HashiCorp Nomad and GitHub Actions.",
    ],
  },
  {
    role: "Full-stack developer intern",
    company: "Addis Way Technologies",
    period: "Jul to Sep 2023",
    points: [
      "Helped develop a large web application with Laravel and React.",
      "Studied and practiced data science alongside the development work.",
    ],
  },
  {
    role: "Full-stack developer intern",
    company: "Anku ICT Consulting PLC",
    period: "Jul to Sep 2022",
    points: [
      "Developed a web application with Node.js and React.",
      "Contributed to a larger application built with Django REST Framework and React.",
    ],
  },
];

export const skills = [
  {
    group: "Frontend",
    items: [
      "React",
      "Next.js",
      "TypeScript",
      "JavaScript",
      "Redux",
      "React Query",
      "Apollo",
      "Tailwind CSS",
      "Framer Motion",
      "HTML",
      "CSS",
    ],
  },
  {
    group: "Backend",
    items: [
      "Python",
      "Django",
      "Django REST Framework",
      "Node.js",
      "Express",
      "Laravel",
      "GraphQL",
    ],
  },
  {
    group: "Data and messaging",
    items: [
      "PostgreSQL",
      "Redis",
      "Apache Kafka",
      "MySQL",
      "MongoDB",
      "Prisma",
    ],
  },
  {
    group: "Infrastructure",
    items: [
      "Docker",
      "Kubernetes",
      "k3s",
      "HashiCorp Nomad",
      "GitHub Actions",
      "Linux",
      "Git",
    ],
  },
  {
    group: "Architecture",
    items: ["Microservices", "REST APIs", "Distributed systems"],
  },
];

export const education = {
  degree: "Computer Science and Engineering",
  school: "Adama Science and Technology University",
  period: "2019 to 2024",
};

export const certificates = [
  {
    name: "AWS Cloud Practitioner Essentials",
    href: "https://coursera.org/share/ac95fadcb690185435bd29e123a2deec",
  },
  {
    name: "Cisco Python Essentials 2",
    href: "https://www.linkedin.com/posts/dawit-yimer-86414823a_python-essentials-2-was-issued-by-cisco-to-activity-7129929344956710913-xd5u",
  },
  {
    name: "Addis Way internship completion",
    href: "https://www.linkedin.com/posts/dawit-yimer-86414823a_internshipcompletion-fullstackdeveloper-addiswaytechnologysolution-activity-7128662989527756802-OQfh",
  },
];
