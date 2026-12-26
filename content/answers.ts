import { cardRequests, projects, site, skills } from "./site";

export type AnswerLink = { label: string; href: string };

export type Answer = {
  text: string;
  links?: AnswerLink[];
  /** Questions offered next. Each must be answerable by an entry below. */
  followUps?: string[];
};

export type Entry = Answer & {
  id: string;
  /** Lowercase words or phrases. Longer phrases count for more. */
  match: string[];
};

const emailLink = { label: "Email me", href: `mailto:${site.email}` };

export const entries: Entry[] = [
  {
    id: "me",
    match: ["who are you", "about you", "about yourself", "tell me about you", "tell me about jason", "introduce", "background", "bio", "who is jason", "yourself"],
    text: "I’m Jason, a full-stack software engineer in Accra, Ghana. I own features end to end, from the database to deployment and monitoring. I built ChaleChop, a live ordering platform that takes real payments, and I’m currently contracting for BTF Educational Consult.",
    followUps: ["What have you built?", "What’s your stack?", "Are you available?"],
  },
  {
    id: "projects",
    match: ["projects", "project", "built", "portfolio", "your work", "made", "side projects", "apps"],
    text: "The big one is ChaleChop, a food ordering platform with four kinds of user and real Paystack payments. I’ve also built BTF Educational Consult’s website and internal workspace, released their mobile app, and made a VS Code extension for Moodle quizzes, an NFC business card, a youth employment portal and an interior design company’s website.",
    links: [{ label: "See the projects", href: "#work" }],
    followUps: ["Tell me about ChaleChop", "What is BTF Workspace?", "Can I get a smart business card?"],
  },
  {
    id: "chalechop",
    match: ["chalechop", "chale chop", "chale", "food", "ordering", "delivery"],
    text: "ChaleChop is a food ordering platform for customers, vendors, riders and admins. I built and launched it with Next.js, TypeScript and MongoDB. You order, the vendor accepts, and you pay before cooking starts. It takes real mobile money and card payments, and I monitor it with Sentry and Discord alerts.",
    links: [{ label: "Read the case study", href: "#chalechop" }],
    followUps: ["How do you handle failed payments?", "What else have you built?"],
  },
  {
    id: "payments",
    match: ["payment", "payments", "paystack", "webhook", "webhooks", "refund", "refunds", "failed payments", "sold out", "mobile money"],
    text: "On ChaleChop, the vendor accepts an order before the customer pays, and cooking only starts once the payment is verified. If the vendor then can’t make it, the customer gets a full refund. Stock only goes down if the item is still there, and a 12-minute window catches webhooks that arrive late.",
    links: [{ label: "Try the payment demo", href: "#payments" }],
    followUps: ["Tell me about ChaleChop", "What’s your stack?"],
  },
  {
    id: "btf",
    match: ["btf", "workspace", "btf workspace", "educational consult", "internal tool", "google play", "app store", "mobile app"],
    text: "I’m a remote contractor for BTF Educational Consult. I designed and built BTF Workspace as the only engineer, putting projects, tasks, teams, student cases and research in one system. I also built their website and released their React Native app, which is on Google Play and the App Store.",
    links: [projects["btf-website"].link!, projects["btf-app"].link!, projects["btf-app"].playStore!],
    followUps: ["Where have you worked?", "Tell me about ChaleChop"],
  },
  {
    id: "card",
    match: ["nfc", "business card", "business cards", "smart card", "smart cards", "smart business card", "smart business cards", "request a card", "request a smart business card", "order a card"],
    text: "I built an NFC business card. Tap it on a phone and your profile opens, with your contact details and links. You can request one for yourself or for your organization, and it starts with an email to me.",
    links: cardRequests.map(({ label, href }) => ({ label: `For ${label.toLowerCase()}`, href })),
    followUps: ["What else have you built?", "How can I contact you?"],
  },
  {
    id: "skills",
    match: ["skills", "skill", "stack", "tech stack", "technologies", "tools", "languages", "frameworks", "react", "typescript", "next.js", "nextjs", "node", "nestjs", "python", "docker", "database", "databases", "postgres", "postgresql", "mongodb", "kafka", "frontend", "backend"],
    text: `Mostly TypeScript, with React and Next.js on the front and Node.js and NestJS behind it. For data I use PostgreSQL and MongoDB. I also work with ${skills[4].items.slice(2).join(", ")}, and Kafka.`,
    links: [{ label: "See all my skills", href: "#skills" }],
    followUps: ["What have you built?", "Where have you worked?"],
  },
  {
    id: "experience",
    match: ["experience", "worked", "work history", "job", "jobs", "career", "companies", "employer", "super tech", "grace tech", "internship", "intern", "national service"],
    text: "I contract for BTF Educational Consult now. Before that I did my National Service as a software engineer at Super Tech Limited, where I streamed Kafka events into Odoo and worked on a Cyber Incident Management System. I also interned as a frontend engineer at Grace Tech Labs.",
    links: [{ label: "See my experience", href: "#experience" }],
    followUps: ["What did you study?", "Are you available?"],
  },
  {
    id: "education",
    match: ["education", "study", "studied", "school", "university", "degree", "graduate", "college"],
    text: "I have a BSc in Computer Science from Central University in Accra, which I finished in 2025.",
    followUps: ["Where have you worked?", "What’s your stack?"],
  },
  {
    id: "availability",
    match: ["available", "availability", "hire", "hiring", "start", "open to", "looking for", "freelance", "contract", "notice period", "why should"],
    text: "Yes, I’m available immediately and open to remote roles. Email is the best way to start.",
    links: [emailLink],
    followUps: ["What time zone are you in?", "What have you built?"],
  },
  {
    id: "location",
    match: ["where are you", "location", "located", "based", "live", "time zone", "timezone", "country", "ghana", "accra", "remote", "relocate"],
    text: "I’m in Accra, Ghana, on GMT+0, so my day fully overlaps with UK and EU teams. I’m open to remote work.",
    followUps: ["Are you available?", "How can I contact you?"],
  },
  {
    id: "contact",
    match: ["contact", "email", "reach", "message you", "linkedin", "github", "get in touch", "talk", "call", "phone"],
    text: "Email works best. You can also find me on LinkedIn and GitHub.",
    links: [emailLink, { label: "LinkedIn", href: site.linkedin }, { label: "GitHub", href: site.github }],
    followUps: ["Are you available?"],
  },
  {
    id: "resume",
    match: ["resume", "résumé", "cv", "curriculum"],
    text: site.resume
      ? "Here’s my CV."
      : "Email me and I’ll send you my CV. Everything on it is also on this page.",
    links: site.resume ? [{ label: "Open my CV", href: site.resume }] : [emailLink],
    followUps: ["Where have you worked?", "What have you built?"],
  },
  {
    id: "site",
    match: ["this site", "this website", "are you ai", "are you real", "bot", "chatbot", "chatgpt", "real person"],
    text: "I wrote these answers in advance, so this isn’t live AI and it never runs out of messages. The site is built with Next.js, TypeScript and Tailwind CSS.",
    followUps: ["What have you built?", "How can I contact you?"],
  },
  {
    id: "hello",
    match: ["hi", "hello", "hey", "good morning", "good afternoon", "good evening", "chale how far"],
    text: "Hey, thanks for stopping by. What would you like to know?",
    followUps: ["Who are you?", "What have you built?", "Are you available?"],
  },
  {
    id: "thanks",
    match: ["thanks", "thank you", "cheers", "bye"],
    text: "You’re welcome. If you’d like to talk, my inbox is open.",
    links: [emailLink],
  },
];

export const fallback: Answer = {
  text: "I haven’t written an answer for that one. Email me and I’ll reply myself, or try one of these.",
  links: [emailLink],
  followUps: ["What have you built?", "What’s your stack?", "Are you available?"],
};
