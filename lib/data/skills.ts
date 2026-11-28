export type SkillTier =
  | "Experienced Through Projects"
  | "Hands-On"
  | "Familiar With"
  | "Currently Exploring"

export interface SkillItem {
  name: string
  tier: SkillTier
  context: string
}

export interface SkillDomain {
  id: "data" | "backend" | "frontend" | "tools"
  code: string
  title: string
  subtitle: string
  summary: string
  skills: SkillItem[]
}

export const skillDomains: SkillDomain[] = [
  {
    id: "data",
    code: "DOMAIN // 01",
    title: "Data Analytics & ML",
    subtitle: "Exploration, statistical modeling & BI reporting",
    summary:
      "Applied across NTI training, Alexandria Petroleum reporting, and predictive/forecasting projects.",
    skills: [
      { name: "Python", tier: "Experienced Through Projects", context: "EDA, modeling & forecasting scripts" },
      { name: "Pandas", tier: "Experienced Through Projects", context: "Data cleaning, wrangling & aggregation" },
      { name: "NumPy", tier: "Experienced Through Projects", context: "Numerical computing & array operations" },
      { name: "Matplotlib", tier: "Experienced Through Projects", context: "Statistical & trend plotting" },
      { name: "Seaborn", tier: "Experienced Through Projects", context: "Distribution & correlation visuals" },
      { name: "Scikit-learn", tier: "Experienced Through Projects", context: "Regression & classification models" },
      { name: "SQL", tier: "Hands-On", context: "Querying & analytical extraction at NTI" },
      { name: "Power BI", tier: "Experienced Through Projects", context: "Supermarket Sales & interactive BI" },
      { name: "Excel", tier: "Hands-On", context: "Operational & quality reporting workflows" },
      { name: "Exploratory Data Analysis", tier: "Experienced Through Projects", context: "Real-world dataset profiling" },
      { name: "Statistical Analysis", tier: "Hands-On", context: "B.Sc. coursework & clinical datasets" },
      { name: "Data Visualization", tier: "Experienced Through Projects", context: "Dashboards & analytical storytelling" },
      { name: "Predictive Modeling", tier: "Experienced Through Projects", context: "COVID-19 survival & clinical indicators" },
      { name: "Regression", tier: "Experienced Through Projects", context: "Trend estimation & sales forecasting" },
      { name: "Sales Forecasting", tier: "Experienced Through Projects", context: "Historical sales trend modeling" },
      { name: "Dashboard Development", tier: "Experienced Through Projects", context: "KPI tracking & business views" },
      { name: "Data Storytelling", tier: "Hands-On", context: "Translating findings for stakeholders" },
    ],
  },
  {
    id: "backend",
    code: "DOMAIN // 02",
    title: "Backend Engineering",
    subtitle: "REST APIs, auth flows & database design",
    summary:
      "Built through multiple structured Node.js, Express.js, and MongoDB backend systems.",
    skills: [
      { name: "Node.js", tier: "Experienced Through Projects", context: "Server-side runtime & API services" },
      { name: "Express.js", tier: "Experienced Through Projects", context: "Routing, middleware & REST endpoints" },
      { name: "MongoDB", tier: "Experienced Through Projects", context: "Document schema & query design" },
      { name: "Mongoose", tier: "Experienced Through Projects", context: "ODM schemas, hooks & validation" },
      { name: "REST APIs", tier: "Experienced Through Projects", context: "Resource-oriented endpoint design" },
      { name: "JWT Authentication", tier: "Experienced Through Projects", context: "Stateless token auth & protected routes" },
      { name: "Authorization", tier: "Experienced Through Projects", context: "Access control & ownership checks" },
      { name: "Role-Based Authorization", tier: "Experienced Through Projects", context: "Multi-role route permissions" },
      { name: "MVC Architecture", tier: "Experienced Through Projects", context: "Separation of routes, controllers & models" },
      { name: "API Validation", tier: "Experienced Through Projects", context: "Request payload & schema validation" },
      { name: "Error Handling", tier: "Experienced Through Projects", context: "Centralized error middleware & status codes" },
      { name: "Database Operations", tier: "Experienced Through Projects", context: "Indexing, relations & query optimization" },
      { name: "CRUD", tier: "Experienced Through Projects", context: "Full resource lifecycle management" },
      { name: "Backend Application Development", tier: "Experienced Through Projects", context: "End-to-end server architecture" },
    ],
  },
  {
    id: "frontend",
    code: "DOMAIN // 03",
    title: "Frontend Development",
    subtitle: "Component architecture, state & responsive UI",
    summary:
      "Connecting backend APIs and live data feeds to clean, responsive user interfaces.",
    skills: [
      { name: "React.js", tier: "Experienced Through Projects", context: "Fresh Cart & Weather applications" },
      { name: "Next.js", tier: "Hands-On", context: "App Router & modern React architecture" },
      { name: "TypeScript", tier: "Hands-On", context: "Type-safe components & data structures" },
      { name: "JavaScript", tier: "Experienced Through Projects", context: "ES6+, async flows & API consumption" },
      { name: "Redux Toolkit", tier: "Experienced Through Projects", context: "Predictable global state in Fresh Cart" },
      { name: "Tailwind CSS", tier: "Hands-On", context: "Utility-first responsive design systems" },
      { name: "Bootstrap", tier: "Familiar With", context: "Rapid responsive grid layouts" },
      { name: "Responsive Design", tier: "Experienced Through Projects", context: "Mobile-first adaptive interfaces" },
      { name: "API Integration", tier: "Experienced Through Projects", context: "REST & OpenWeather data fetching" },
      { name: "Frontend Application Development", tier: "Experienced Through Projects", context: "Interactive SPA & client workflows" },
    ],
  },
  {
    id: "tools",
    code: "DOMAIN // 04",
    title: "Tools & Workflow",
    subtitle: "Version control, API testing & notebooks",
    summary:
      "Daily engineering and analytical environment tools used across projects and internships.",
    skills: [
      { name: "Git", tier: "Hands-On", context: "Branching, commits & version history" },
      { name: "GitHub", tier: "Hands-On", context: "Repository hosting & collaboration" },
      { name: "Postman", tier: "Experienced Through Projects", context: "Endpoint testing & auth verification" },
      { name: "Jupyter Notebook", tier: "Experienced Through Projects", context: "Interactive EDA & ML experimentation" },
      { name: "Visual Studio Code", tier: "Hands-On", context: "Primary code & debugging environment" },
    ],
  },
]

export const skillTiers: SkillTier[] = [
  "Experienced Through Projects",
  "Hands-On",
  "Familiar With",
  "Currently Exploring",
]
