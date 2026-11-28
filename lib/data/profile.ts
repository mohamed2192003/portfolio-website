export interface SocialLink {
  label: string
  href: string
  handle: string
}

export const profile = {
  name: "Mohamed Shawky",
  fullName: "Mohamed Shawky Mohamed Ibrahim",
  monogram: "MS",
  location: "Alexandria, Egypt",
  roleLine: "FULL-STACK DEVELOPER  |  DATA ANALYTICS",
  tagline: "I build systems that make data usable.",
  heroHeadline: "From Data to Decisions. From Code to Systems.",
  positioningStatement:
    "Full-stack developer with a data analyst's eye. I build web systems that turn a company's data into screens people can decide from, from the PostgreSQL schema to the Next.js interface.",
  about: {
    lead: "Most business software shows you data. I build software that helps you decide.",
    paragraphs: [
      "I started in data analysis, and that order matters. Before I build a screen, I ask what decision it is supposed to support. Then I build the whole thing: database, API, and interface.",
      "Today I work as a Full Stack Engineer at Samy Modern, a furniture company in Alexandria, where I am the sole engineer building its e-commerce platform and admin panel with Next.js, NestJS, PostgreSQL, and Prisma. The admin side includes sales reports and product statistics, so the business can see what sells.",
      "That work sits on a foundation in Statistics and Computer Science at Alexandria University, data analytics training at the National Telecommunication Institute (NTI), and earlier operational roles in petroleum production reporting and hospital information systems, where I saw how real organizations record and use their numbers.",
    ],
    pillars: [
      {
        code: "01",
        title: "I build complete systems",
        detail:
          "Database design, API, and interface as one piece of work: Next.js, NestJS, PostgreSQL, Prisma, and TypeScript.",
      },
      {
        code: "02",
        title: "I understand the data",
        detail:
          "SQL, Python, and Power BI. I know which numbers a business needs to see and how to put them on a screen that reads at a glance.",
      },
      {
        code: "03",
        title: "I know how operations run",
        detail:
          "First-hand exposure to production reporting, healthcare records, and retail, so the software fits the way people actually work.",
      },
    ],
  },
  contact: {
    headline: "Let's build something useful.",
    subheadline:
      "Open to full-time roles and freelance projects, remote or in Alexandria, Egypt.",
    email: "mohamedshawky1335@gmail.com",
    phone: "+20 1019625214",
    availability: "Open to full-time roles and freelance projects",
    languages: [
      { name: "Arabic", level: "Native" },
      { name: "English", level: "Professional Working Proficiency" },
    ],
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mohamed-shawky-dev",
      handle: "mohamed-shawky-dev",
    },
    {
      label: "GitHub",
      href: "https://github.com/mohamed2192003",
      handle: "mohamed2192003",
    },
    {
      label: "Email",
      href: "mailto:mohamedshawky1335@gmail.com",
      handle: "mohamedshawky1335@gmail.com",
    },
  ] satisfies SocialLink[],
} as const
