export type SkillTier = "Experienced Through Projects" | "Hands-On" | "Familiar With"

export interface SkillItem {
  name: string
  tier: SkillTier
  context: string
}

export interface SkillDomain {
  id: "backend" | "frontend" | "data" | "tools"
  code: string
  title: string
  subtitle: string
  summary: string
  skills: SkillItem[]
}

export const skillDomains: SkillDomain[] = [
  {
    id: "backend",
    code: "DOMAIN // 01",
    title: "Backend & Databases",
    subtitle: "APIs, auth, and data modeling",
    summary: "Used daily at Samy Modern and across the NestJS and Express backend projects.",
    skills: [
      { name: "NestJS", tier: "Experienced Through Projects", context: "Samy Modern API & E-Commerce API" },
      { name: "Node.js", tier: "Experienced Through Projects", context: "Server-side runtime for every backend" },
      { name: "Express.js", tier: "Experienced Through Projects", context: "Social Media App API" },
      { name: "PostgreSQL", tier: "Experienced Through Projects", context: "Samy Modern production database" },
      { name: "Prisma", tier: "Experienced Through Projects", context: "Schema, migrations & queries" },
      { name: "MongoDB & Mongoose", tier: "Experienced Through Projects", context: "Document schemas & validation" },
      { name: "REST APIs", tier: "Experienced Through Projects", context: "Resource-oriented endpoint design" },
      { name: "JWT Auth & Roles", tier: "Experienced Through Projects", context: "Protected routes & access control" },
      { name: "Redis", tier: "Hands-On", context: "Social Media App API" },
    ],
  },
  {
    id: "frontend",
    code: "DOMAIN // 02",
    title: "Frontend",
    subtitle: "Interfaces, state, and responsive UI",
    summary: "Storefronts, admin panels, and dashboards that read clearly on any screen.",
    skills: [
      { name: "Next.js", tier: "Experienced Through Projects", context: "Samy Modern storefront & admin" },
      { name: "React", tier: "Experienced Through Projects", context: "Fresh Cart & Weather applications" },
      { name: "TypeScript", tier: "Experienced Through Projects", context: "Front end and back end" },
      { name: "JavaScript", tier: "Experienced Through Projects", context: "ES6+, async flows & API consumption" },
      { name: "Tailwind CSS", tier: "Experienced Through Projects", context: "Utility-first responsive design" },
      { name: "Redux Toolkit", tier: "Experienced Through Projects", context: "Global state in Fresh Cart" },
      { name: "TanStack Query", tier: "Hands-On", context: "Data fetching & caching in Fresh Cart" },
    ],
  },
  {
    id: "data",
    code: "DOMAIN // 03",
    title: "Data Analytics",
    subtitle: "Analysis, modeling, and reporting",
    summary: "Applied at NTI, in petroleum reporting, and in the reports inside the systems I build.",
    skills: [
      { name: "SQL", tier: "Experienced Through Projects", context: "Reporting queries & analysis" },
      { name: "Python", tier: "Experienced Through Projects", context: "EDA, modeling & forecasting" },
      { name: "Pandas & NumPy", tier: "Experienced Through Projects", context: "Cleaning, wrangling & aggregation" },
      { name: "Power BI", tier: "Experienced Through Projects", context: "Interactive dashboards at NTI" },
      { name: "Scikit-learn", tier: "Experienced Through Projects", context: "Regression & classification models" },
      { name: "Statistical Analysis", tier: "Hands-On", context: "B.Sc. coursework & clinical datasets" },
      { name: "Excel", tier: "Hands-On", context: "Operational reporting & dashboards" },
    ],
  },
  {
    id: "tools",
    code: "DOMAIN // 04",
    title: "Tools & Workflow",
    subtitle: "Version control, API testing, and notebooks",
    summary: "The everyday environment across projects.",
    skills: [
      { name: "Git & GitHub", tier: "Experienced Through Projects", context: "Version control for every project" },
      { name: "Postman", tier: "Experienced Through Projects", context: "Endpoint testing & auth verification" },
      { name: "Jupyter Notebook", tier: "Experienced Through Projects", context: "Interactive EDA & ML experiments" },
    ],
  },
]

export const skillTiers: SkillTier[] = ["Experienced Through Projects", "Hands-On", "Familiar With"]
