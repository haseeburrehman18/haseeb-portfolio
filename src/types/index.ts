import type { LucideIcon } from "lucide-react";

export interface NavItem {
  label: string;
  href: `#${string}`;
  /** Optional short mono tag shown in the command palette / mobile nav. */
  tag?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: LucideIcon;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  /** Short label shown on the card (e.g. the product name). */
  label: string;
  summary: string;
  description: string;
  stack: string[];
  features: string[];
  links: {
    demo?: string;
    github?: string;
  };
  /** Category used by the project filter. */
  category: "SaaS" | "Security" | "Systems";
  /** Selects the bespoke cover artwork drawn for this project. */
  coverVariant: "saas" | "security" | "systems";
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  start: string;
  end: string;
  score: string;
}

export interface CertificationItem {
  title: string;
  issuer: string;
  credentialId: string;
}

export interface SiteConfig {
  name: string;
  role: string;
  tagline: string;
  summary: string;
  location: string;
  email: string;
  phone: string;
  /** Resume file placed in /public. */
  resumeUrl: string;
  /** Portrait image placed in /public. */
  avatar: string;
  socials: {
    github: string;
    linkedin: string;
  };
}

export interface ValueItem {
  /** lucide icon name resolved in the component. */
  icon: LucideIcon;
  title: string;
  description: string;
}

export interface JourneyItem {
  year: string;
  title: string;
  detail: string;
}

/* ── GitHub integration ── */

export interface GitHubProfile {
  login: string;
  name: string | null;
  avatarUrl: string;
  htmlUrl: string;
  bio: string | null;
  publicRepos: number;
  followers: number;
  following: number;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  stars: number;
  forks: number;
  language: string | null;
  updatedAt: string;
  topics: string[];
}

export interface ContributionDay {
  date: string;
  count: number;
  /** 0–4 intensity bucket, matching GitHub's own scale. */
  level: 0 | 1 | 2 | 3 | 4;
}

export interface GitHubData {
  configured: boolean;
  profile?: GitHubProfile;
  totalStars?: number;
  repos?: GitHubRepo[];
  contributions?: {
    total: number;
    weeks: ContributionDay[][];
  };
  /** Present when a fetch failed but the handle is configured. */
  error?: string;
}
