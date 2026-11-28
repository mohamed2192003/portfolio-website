export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  type: "Full-time" | "Internship" | "Operational Role" | "Customer Operations"
  domainTag: string
  highlights: string[]
  evolutionNote: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  status: "In Progress" | "Completed"
  details: string[]
}

export const experiences: ExperienceItem[] = [
  {
    id: "samy-modern",
    role: "Full Stack Engineer",
    organization: "Samy Modern",
    period: "July 2026 – Present",
    type: "Full-time",
    domainTag: "E-COMMERCE & ADMIN SYSTEMS",
    highlights: [
      "Sole engineer building the company's e-commerce platform and admin panel from the ground up (in development).",
      "Own the full build end to end: database design, API, storefront, and admin panel.",
      "Building the admin dashboard with sales reports and product statistics, so the business can see what sells.",
      "Stack: Next.js, NestJS, PostgreSQL 16, Prisma.",
    ],
    evolutionNote: "Where data analysis and full-stack engineering meet in one production system.",
  },
  {
    id: "nti",
    role: "Data Analysis Intern",
    organization: "National Telecommunication Institute (NTI)",
    period: "June 2025 – August 2025",
    type: "Internship",
    domainTag: "DATA ANALYTICS & BI",
    highlights: [
      "Performed exploratory data analysis using Python on real-world datasets.",
      "Developed interactive dashboards and reports using Power BI.",
      "Applied SQL and statistical techniques to derive business insights.",
    ],
    evolutionNote: "Formalized Python, SQL, and Power BI analytics workflows on real datasets.",
  },
  {
    id: "alexandria-petroleum",
    role: "Intern",
    organization: "Alexandria Petroleum Company",
    period: "August 2025",
    type: "Internship",
    domainTag: "INDUSTRIAL ANALYTICS",
    highlights: [
      "Assisted in production analytics reporting and operational data management.",
      "Worked with industrial datasets and reporting systems.",
    ],
    evolutionNote: "Applied analytical reporting inside an enterprise petroleum environment.",
  },
  {
    id: "hospital-coordinator",
    role: "Hospital Coordinator Intern",
    organization: "Healthcare Institution",
    period: "2024",
    type: "Internship",
    domainTag: "HEALTHCARE SYSTEMS (HIS)",
    highlights: [
      "Worked with SAP-based Hospital Information Systems (HIS).",
      "Assisted with patient records, admissions workflows, and medical documentation.",
    ],
    evolutionNote: "Gained hands-on operational exposure to enterprise HIS & healthcare workflows.",
  },
  {
    id: "masr-petroleum",
    role: "Production Assistant",
    organization: "Masr Petroleum",
    period: "May 2023 – October 2024",
    type: "Operational Role",
    domainTag: "OPERATIONAL DATA",
    highlights: [
      "Collected and organized operational data for performance and quality reports.",
      "Identified recurring downtime patterns to support operational improvements.",
    ],
    evolutionNote: "Discovered the power of structured data in diagnosing recurring operational bottlenecks.",
  },
  {
    id: "pbs",
    role: "Customer Service Representative",
    organization: "PBS",
    period: "February 2022 – May 2022",
    type: "Customer Operations",
    domainTag: "CLIENT OPERATIONS",
    highlights: [
      "Managed high-volume customer interactions.",
      "Maintained accurate activity records.",
    ],
    evolutionNote: "Built discipline in accurate record-keeping and stakeholder communication.",
  },
]

export const educationList: EducationItem[] = [
  {
    id: "alexandria-university",
    degree: "Bachelor of Science in Statistics & Computer Science",
    institution: "Faculty of Science, Alexandria University",
    period: "2022 – Present",
    status: "In Progress",
    details: [
      "Relevant Coursework: Data Analysis, Statistical Modeling, Machine Learning, Database Systems, Data Visualization, Software Engineering.",
    ],
  },
  {
    id: "route-full-stack",
    degree: "Full-Stack Web Development Diploma",
    institution: "Route Academy",
    period: "2026",
    status: "Completed",
    details: [
      "Recognized as a Top Achiever in the program.",
      "Named Top Performer in the Back-End Development (Node.js) track.",
    ],
  },
  {
    id: "route-front-end",
    degree: "Professional Program in Front-End Web Development",
    institution: "Route Academy",
    period: "2024",
    status: "Completed",
    details: ["Front-end development diploma."],
  },
]
