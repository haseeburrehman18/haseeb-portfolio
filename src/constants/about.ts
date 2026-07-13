import { GitBranch, Gauge, ShieldCheck, Users } from "lucide-react";
import type { JourneyItem, ValueItem } from "@/types";

/* Each value below maps to concrete, verifiable evidence from the résumé —
   nothing here is aspirational filler. */
export const values: ValueItem[] = [
  {
    icon: GitBranch,
    title: "Maintainable by default",
    description:
      "Delivering maintainable features across frontend and backend systems, not just code that ships once.",
  },
  {
    icon: Gauge,
    title: "Performance minded",
    description:
      "Diagnosed and resolved front-end bottlenecks, cutting page load time by roughly 20–30%.",
  },
  {
    icon: ShieldCheck,
    title: "Security aware",
    description:
      "Built client-side encryption and granular RBAC so systems stay safe by design.",
  },
  {
    icon: Users,
    title: "Team player",
    description:
      "Worked directly with senior developers in an agile team, shipping from shared design specs.",
  },
];

/* A compact career timeline drawn only from dates on the résumé. */
export const journey: JourneyItem[] = [
  {
    year: "2023",
    title: "Started B.Sc. Software Engineering",
    detail: "Superior University, Lahore — currently maintaining a 3.7 / 4.0 CGPA.",
  },
  {
    year: "2025",
    title: "Junior Web Developer at Saimtec",
    detail: "Shipped responsive React.js & Node.js features in an agile team (May–Aug).",
  },
  {
    year: "Now",
    title: "Building full-stack products",
    detail: "Designing multi-tenant SaaS platforms with Next.js, NestJS, and PostgreSQL.",
  },
];
