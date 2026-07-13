import { Github, Linkedin, Mail } from "lucide-react";
import type { NavItem, SocialLink } from "@/types";
import { siteConfig } from "@/constants/site";

export const navItems: NavItem[] = [
  { label: "About", href: "#about", tag: "about" },
  { label: "Skills", href: "#skills", tag: "skills" },
  { label: "Experience", href: "#experience", tag: "work" },
  { label: "Projects", href: "#projects", tag: "projects" },
  { label: "Education", href: "#education", tag: "edu" },
  { label: "Contact", href: "#contact", tag: "contact" },
];

/** Section ids observed by the scroll-spy, in document order. */
export const sectionIds: string[] = [
  "hero",
  ...navItems.map((item) => item.href.slice(1)),
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: siteConfig.socials.github, icon: Github },
  { label: "LinkedIn", href: siteConfig.socials.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${siteConfig.email}`, icon: Mail },
];
