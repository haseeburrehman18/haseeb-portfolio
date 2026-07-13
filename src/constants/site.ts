import type {
  CertificationItem,
  EducationItem,
  ExperienceItem,
  ProjectItem,
  SiteConfig,
  SkillGroup,
} from "@/types";

/* ────────────────────────────────────────────────────────────
   SINGLE SOURCE OF TRUTH
   Every value below is taken directly from Haseeb's resume.
   Nothing here is invented.

   ⚠️ TWO THINGS YOU MUST FILL IN — the resume lists "LinkedIn" and
   "GitHub" as links but does not include their URLs. Replace the two
   placeholders in `socials` below with your real profile URLs.
   ──────────────────────────────────────────────────────────── */

export const siteConfig: SiteConfig = {
  name: "Haseeb Ur Rehman",
  role: "Software Engineer",
  tagline: "Full-Stack Web Development",
  summary:
    "Software Engineer focused on full-stack web development, with hands-on experience building responsive web applications and a multi-tenant SaaS platform using Next.js, NestJS, Node.js, React.js, PostgreSQL, and SQL Server. Comfortable working in team environments, troubleshooting issues, and delivering maintainable features across frontend and backend systems.",
  location: "Lahore, Pakistan",
  email: "haseeburrehmanofficial18@gmail.com",
  phone: "+92 320 7790975",
  resumeUrl: "/Haseeb_Ur_Rehman.pdf",
  avatar: "/haseeb.jpg",
  socials: {
    github: "https://github.com/haseeburrehman18",
    linkedin: "https://www.linkedin.com/in/haseeburrehman18/",
  },
};

/** Roles cycled through the hero typing animation (derived from the resume). */
export const heroRoles: string[] = [
  "Full-Stack Web Developer",
  "Next.js & NestJS Engineer",
  "SaaS Platform Builder",
  "React & Node.js Developer",
];

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "C++", "HTML", "CSS"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js"],
  },
  {
    category: "Backend",
    items: ["NestJS", "Node.js", "REST APIs"],
  },
  {
    category: "Databases",
    items: ["PostgreSQL", "SQL Server"],
  },
  {
    category: "Tools",
    items: ["Git", "GitHub", "Postman", "VS Code"],
  },
];

export const experience: ExperienceItem[] = [
  {
    role: "Junior Web Developer",
    company: "Saimtec",
    location: "Lahore, Pakistan",
    start: "May 2025",
    end: "Aug 2025",
    highlights: [
      "Built and shipped responsive web features using React.js and Node.js, collaborating directly with senior developers in an agile team environment.",
      "Diagnosed and resolved front-end performance issues, reducing page load time by approximately 20–30%.",
      "Integrated third-party APIs and implemented UI components from design specs, maintaining cross-browser compatibility across all assigned projects.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    slug: "workhubs",
    title: "Multi-Tenant SaaS Platform (WorkHubs)",
    label: "WorkHubs",
    summary: "A multi-tenant SaaS with RBAC, real-time analytics, and 5+ core modules.",
    description:
      "Developed a multi-tenant SaaS platform spanning 5+ core modules including clients, projects, tasks, teams, and analytics.",
    stack: ["Next.js", "NestJS", "PostgreSQL"],
    features: [
      "5+ core modules: clients, projects, tasks, teams, and analytics.",
      "JWT-based authentication with granular role-based access control (RBAC) across admin, manager, and viewer roles.",
      "Real-time analytics dashboards and reporting modules giving teams actionable insight into project and task progress.",
    ],
    links: {
      // Resume lists a "Live Demo" link but no URL — add it here when available.
      demo: "https://workhubs.vercel.app/",
    },
    category: "SaaS",
    coverVariant: "saas",
  },
  {
    slug: "encrypted-data-hub",
    title: "Encrypted Personal Data Hub",
    label: "Data Hub",
    summary: "Client-side encrypted data management with scoped, selective sharing.",
    description:
      "Developed a client-side encrypted data management app where user data is encrypted before transmission, keeping the server blind to plaintext content.",
    stack: ["Node.js", "SQL", "HTML/CSS"],
    features: [
      "Client-side encryption so the server never sees plaintext content.",
      "Selective data-sharing system granting scoped access to specific records without exposing the full dataset.",
      "Backend services and database integrations built with Node.js, SQL, and HTML/CSS.",
    ],
    links: {
      // Resume lists a GitHub link but no URL — add it here when available.
      github: "",
    },
    category: "Security",
    coverVariant: "security",
  },
  {
    slug: "bank-transaction-system",
    title: "Bank Transaction System",
    label: "Bank System",
    summary: "A console banking engine in C++ built on OOP principles.",
    description:
      "Developed a console-based banking application in C++ using Object-Oriented Programming (OOP) principles.",
    stack: ["C++", "OOP"],
    features: [
      "Account management, transaction processing, and file-based storage.",
      "Implemented using core data structures and OOP design.",
    ],
    links: {
      github: "",
    },
    category: "Systems",
    coverVariant: "systems",
  },
];

export const education: EducationItem[] = [
  {
    institution: "Superior University",
    degree: "B.Sc. Software Engineering",
    location: "Lahore, Pakistan",
    start: "2023",
    end: "2027",
    score: "CGPA: 3.7 / 4.0",
  },
];

export const certifications: CertificationItem[] = [
  {
    title: "Intro to SQL",
    issuer: "SoloLearn",
    credentialId: "CC-ACPYBK6X",
  },
];

/** Small headline stats for the About section (all derived from the resume). */
export const stats: { value: number; suffix: string; label: string }[] = [
  { value: 3, suffix: "+", label: "Shipped projects" },
  { value: 5, suffix: "+", label: "SaaS modules built" },
  { value: 30, suffix: "%", label: "Faster page loads" },
  { value: 3.7, suffix: "", label: "CGPA / 4.0" },
];
