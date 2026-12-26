/**
 * Everything the site says lives here. Facts come from Jason’s CV.
 * Optional fields stay undefined until confirmed; the UI hides what’s missing.
 */

import { asset } from "@/lib/asset";

export const site = {
  name: "Jason Asamoah",
  role: "Full-stack software engineer",
  intro:
    "I ship production software that people use and pay through, from the database to deployment and monitoring.",
  availability: "Available now. Based in Accra (GMT+0) and open to work.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://jasonasamoah.is-a.dev",
  email: "jasonmisco11@gmail.com",
  github: "https://github.com/JasonMisco11",
  linkedin: "https://www.linkedin.com/in/jason-asamoah-90936b281",
  /** Path under /public, e.g. "/jason-asamoah-cv.pdf". Buttons appear once it’s set. */
  resume: asset("/jason-asamoah-cv.pdf") as string | undefined,
};

export type DemoVideo = {
  /** A file under /public, or the id at the end of a loom.com/share/<id> link. */
  source: { file: string } | { loomId: string };
  title: string;
  /** Still image shown until the visitor presses play. */
  poster: string;
};

export type ProjectId = "chalechop" | "btf-website" | "btf-app" | "btf-workspace" | "gift" | "nfc" | "joseph" | "saf";

export type Project = {
  id: ProjectId;
  name: string;
  summary: string;
  stack: string[];
  link?: { href: string; label: string };
  link2?: { href: string; label: string };
  playStore?: { href: string; label: string };
  video?: DemoVideo;
};

export const projects: Record<ProjectId, Project> = {
  chalechop: {
    id: "chalechop",
    name: "ChaleChop",
    summary:
      "A live food ordering platform for customers, vendors, riders and admins, taking real mobile money and card payments through Paystack.",
    stack: ["Next.js", "TypeScript", "MongoDB", "Paystack", "Sentry"],
    link: { href: "https://chalechop.com", label: "Visit chalechop.com" },
  },
  "btf-website": {
    id: "btf-website",
    name: "BTF Educational Consult",
    summary:
      "I built the company’s public website in Next.js. It scores 100 for performance in Lighthouse.",
    stack: [],
    link: { href: "https://www.btfeducationalconsult.com", label: "Visit the BTF website" },
  },
  "btf-app": {
    id: "btf-app",
    name: "BTF app",
    summary:
      "Courses, mentors and scholarships for students in Ghana. I took over the React Native app partway through and got it released.",
    stack: [],
    link: {
      href: "https://apps.apple.com/gh/app/build-the-future-educonsult/id6846412973",
      label: "View on the App Store",
    },
    playStore: {
      href: "https://play.google.com/store/apps/details?id=com.buildthefuture.educconsult",
      label: "Get it on Google Play",
    },
    link2: {
       href: "https://www.btfeducationalconsult.com/contact", 
       label: "Contact BTF Educational Consult" 
      },
  },
  "btf-workspace": {
    id: "btf-workspace",
    name: "BTF Workspace",
    summary:
      "The team’s internal platform, which I designed and built as the only engineer. It puts projects, tasks, teams, student cases and research in one system. Spreadsheet import moves existing records in without retyping.",
    stack: ["NestJS", "Prisma", "PostgreSQL", "React"],
    video: {
      source: { file: asset("/videos/btf-workspace.mp4") },
      title: "A tour of BTF Workspace: the home page, tasks as a list and a board, moving a task and opening its history, the research library, Connect and its event calendar, team chat, team access, and settings",
      poster: asset("/images/btf-workspace.webp"),
    },
  },
  gift: {
    id: "gift",
    name: "GIFT quizzes for VS Code",
    summary:
      "An extension that writes quiz questions in GIFT, the text format Moodle imports. Edit the question to see the output.",
    stack: ["TypeScript", "VS Code API"],
    link: { href: "https://github.com/JasonMisco11/Gift-Format", label: "View the code on GitHub" },
  },
  nfc: {
    id: "nfc",
    name: "NFC business card",
    summary: "Tap the card on a phone and the owner’s profile opens, with their contact details and links.",
    stack: ["NFC"],
  },
  joseph: {
    id: "joseph",
    name: "Joseph Initiative",
    summary:
      "A youth employment portal. I built the registration and job listings that connect young people to internships, National Service and jobs.",
    stack: [],
    link: { href: "https://joseph-project-two.vercel.app", label: "Visit Joseph Initiative" },
  },
  saf: {
    id: "saf",
    name: "SAF Interior",
    summary: "I designed and built the whole website for this interior design company, with its services, a gallery, a blog and booking.",
    stack: [],
    link: { href: "https://safinterior.com", label: "Visit SAF Interior" },
    link2: { href: "https://safinterior.com/#contact", label: "Contact SAF Interior" },  
  },
};

const mailto = (subject: string, lines: string[]) =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\r\n"))}`;

/** Each link opens an email the visitor finishes and sends. */
export const cardRequests = [
  {
    label: "Entrepreneurs",
    detail: "A card for you and your business.",
    href: mailto("Smart business card for an entrepreneur", [
      "Hi Jason,",
      "",
      "I’d like a smart business card.",
      "",
      "My name:",
      "My business:",
      "What the card should open (contact details, website, social links):",
      "How many cards:",
      "",
      "Thanks",
    ]),
  },
  {
    label: "Organizations",
    detail: "Cards for your team or company.",
    href: mailto("Smart business cards for an organization", [
      "Hi Jason,",
      "",
      "We’d like smart business cards for our team.",
      "",
      "My name:",
      "Organization:",
      "How many people need a card:",
      "What the cards should open (contact details, website, social links):",
      "",
      "Thanks",
    ]),
  },
];

export const experience = [
  {
    company: "BTF Educational Consult",
    role: "Software Engineer, contract",
    place: "Remote",
    dates: "Oct 2026 to now",
    points: [
      "Took over a React Native app partway through and released it on Google Play. It’s now on the App Store too.",
      "Designed and delivered BTF Workspace end to end as the sole engineer, putting five core workflows in one system.",
      "Built the company website in Next.js.",
    ],
  },
  {
    company: "Super Tech Limited",
    role: "Software Engineer, National Service",
    place: "Accra",
    dates: "Nov 2025 to Sep 2026",
    points: [
      "Built reusable Next.js interfaces and the audit reporting workflow for a Cyber Incident Management System.",
      "Streamed Kafka ticket events into Odoo, which ended the manual handoff from ticket to task.",
      "Deployed Paperless-ngx and Paperless-AI for OCR indexing, AI-assisted classification and email ingestion.",
    ],
  },
  {
    company: "Grace Tech Labs",
    role: "Frontend Engineer Intern",
    place: "Accra",
    dates: "Oct 2025 to Jan 2026",
    points: ["Turned Figma designs into reusable, responsive React and TypeScript components."],
  },
];

export const education = {
  degree: "BSc Computer Science",
  school: "Central University, Accra",
  dates: "2022 to 2025",
};

export const skills = [
  { group: "Languages", items: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"] },
  { group: "Frontend", items: ["React", "Next.js", "React Native", "Tailwind CSS", "Vite"] },
  { group: "Backend and APIs", items: ["Node.js", "NestJS", "REST APIs", "Kafka", "Paystack", "Odoo"] },
  { group: "Databases", items: ["PostgreSQL with Prisma", "MongoDB with Mongoose", "Oracle SQL"] },
  { group: "DevOps and monitoring", items: ["Git", "GitHub", "GitLab CI/CD", "Docker", "Vercel", "Sentry"] },
];
