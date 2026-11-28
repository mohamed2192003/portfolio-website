export interface SocialLink {
  label: string
  href: string
  handle: string
  isPlaceholder?: boolean
}

export const profile = {
  name: "Mohamed Shawky",
  fullName: "Mohamed Shawky Mohamed Ibrahim",
  monogram: "MS",
  location: "Alexandria, Egypt",
  roleLine: "DATA ANALYST  |  BACKEND DEVELOPER  |  SOFTWARE ENGINEERING",
  heroHeadline: "From Data to Decisions. From Code to Systems.",
  positioningStatement:
    "Pursuing Statistics & Computer Science at Alexandria University while building practical bridges between exploratory data analytics, backend API engineering, and operational business workflows.",
  about: {
    lead: "I study how numbers behave—and how software systems turn raw records into reliable decisions.",
    paragraphs: [
      "My academic foundation in Statistics and Computer Science at Alexandria University (2022–Present) pairs mathematical rigor with practical software engineering. Rather than treating data analysis and application development as separate worlds, I focus on where they intersect: structured databases, clean APIs, statistical modeling, and decision-ready dashboards.",
      "Outside the classroom, my experience spans customer operations at PBS, production quality reporting at Masr Petroleum, SAP-based Hospital Information Systems workflows as a Hospital Coordinator Intern, industrial reporting at Alexandria Petroleum Company, and data analytics training at the National Telecommunication Institute (NTI).",
      "Today, I build Node.js and Express.js backend architectures, Python and Power BI analytical workflows, and React/Next.js interfaces—while exploring AI-assisted visual production in my Creative Lab.",
    ],
    pillars: [
      {
        code: "01",
        title: "Analytical Rigor",
        detail:
          "Statistical thinking, exploratory data analysis, regression, and forecasting grounded in real datasets.",
      },
      {
        code: "02",
        title: "Backend Architecture",
        detail:
          "MVC-structured Node.js & Express.js services, MongoDB data modeling, JWT auth, validation, and error handling.",
      },
      {
        code: "03",
        title: "Operational Context",
        detail:
          "First-hand exposure to petroleum production reporting, healthcare HIS workflows, and high-volume service records.",
      },
      {
        code: "04",
        title: "Applied Frontend & AI",
        detail:
          "Responsive React.js & Next.js interfaces paired with exploratory AI-assisted visual and video workflows.",
      },
    ],
  },
  contact: {
    headline: "Let's build something meaningful.",
    subheadline:
      "Open to Data Analyst, Backend Developer, and Junior Software Engineering opportunities—remote or in Alexandria, Egypt.",
    email: "hamoshawky995@gmail.com",
    phone: "+20 1019625214",
    availability: "Available for internships, junior roles & collaborative projects",
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "English", level: "Professional Working Proficiency" },
    ],
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mohamed-shawky-52ab94248",
      handle: "mohamed-shawky-52ab94248",
    },
    {
      label: "GitHub",
      // Editable placeholder: replace with your exact GitHub profile URL
      href: "https://github.com",
      handle: "github.com (update handle)",
      isPlaceholder: true,
    },
    {
      label: "Email",
      href: "mailto:hamoshawky995@gmail.com",
      handle: "hamoshawky995@gmail.com",
    },
  ] satisfies SocialLink[],
} as const
