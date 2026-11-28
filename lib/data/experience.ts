export interface ExperienceItem {
  id: string
  role: string
  organization: string
  period: string
  type: "Internship" | "Operational Role" | "Customer Operations"
  domainTag: string
  highlights: string[]
  evolutionNote: string
}

export interface EducationItem {
  id: string
  degree: string
  institution: string
  period: string
  status: "In Progress" | "Editable Placeholder"
  details: string[]
  isPlaceholder?: boolean
}

export const experiences: ExperienceItem[] = [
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
      "Strengthened communication, problem-solving, and client service skills.",
    ],
    evolutionNote: "Built discipline in accurate record-keeping and stakeholder communication.",
  },
]

export const educationList: EducationItem[] = [
  {
    id: "alexandria-university",
    degree: "Bachelor of Science in Statistics & Computer Science",
    institution: "Faculty of Science — Alexandria University",
    period: "2022 – Present",
    status: "In Progress",
    details: [
      "Relevant Coursework: Data Analysis, Statistical Modeling, Machine Learning, Database Systems, Data Visualization, Software Engineering.",
    ],
  },
  {
    id: "route-academy-placeholder",
    degree: "Full Stack Web Development Diploma & Top Achiever Recognition",
    institution: "Route Academy (Confirm exact dates & details)",
    period: "[Editable Placeholder — Dates TBD]",
    status: "Editable Placeholder",
    isPlaceholder: true,
    details: [
      "Placeholder slot ready for confirmed diploma dates, track details, and Top Achiever recognition.",
    ],
  },
]

export const enterprisePillars = [
  {
    code: "01",
    environment: "Petroleum Operations",
    organizations: "Masr Petroleum • Alexandria Petroleum Company",
    focus: "Production reporting, operational datasets, quality metrics, and recurring downtime pattern tracking.",
  },
  {
    code: "02",
    environment: "Healthcare Workflows",
    organizations: "Healthcare Institution (Hospital Coordinator Intern)",
    focus: "Operational exposure to SAP-based Hospital Information Systems (HIS), patient records, admissions workflows, and medical documentation.",
  },
  {
    code: "03",
    environment: "Data & Software Bridge",
    organizations: "NTI • Academic & Engineering Projects",
    focus: "Translating operational records into structured databases, validated REST APIs, and decision-ready BI dashboards.",
  },
]
