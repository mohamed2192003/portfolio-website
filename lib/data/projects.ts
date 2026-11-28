export type ProjectFilterCategory = "All" | "Full-Stack" | "Backend" | "Frontend" | "Data & ML"

export interface ProjectCaseStudy {
  id: string
  index: string
  title: string
  categoryLabel: string
  filterCategories: Exclude<ProjectFilterCategory, "All">[]
  layoutVariant: "backend" | "frontend" | "analytics" | "ml"
  summary: string
  contribution: string
  problem: string
  solution: string
  technologies: string[]
  keyFeatures: string[]
  architectureFlow?: string[]
  pipelineSteps?: string[]
  uiHighlights?: string[]
  status?: string
  repoUrl?: string
  repoNote?: string
  liveUrl?: string
}

export interface AdditionalProjectItem {
  id: string
  title: string
  category: Exclude<ProjectFilterCategory, "All">
  description: string
  technologies: string[]
  repoUrl?: string
}

const github = "https://github.com/mohamed2192003"

export const featuredProjects: ProjectCaseStudy[] = [
  {
    id: "samy-modern-platform",
    index: "01",
    title: "Samy Modern E-Commerce Platform & Admin Panel",
    categoryLabel: "Full-Stack · Production Work",
    filterCategories: ["Full-Stack"],
    layoutVariant: "backend",
    status: "In development",
    summary:
      "The online store and admin panel for Samy Modern, a furniture company. Customers will browse and order the catalog online, and the team runs products, orders, and reports without a developer.",
    contribution:
      "Sole engineer on the project. I own the database design, the API, the storefront, and the admin panel.",
    problem:
      "A furniture business needs its catalog online and needs to see what sells, without depending on a developer for every product change or report.",
    solution:
      "A Next.js storefront and admin panel on a NestJS API with PostgreSQL and Prisma. The admin dashboard turns order data into sales reports and product statistics.",
    technologies: ["Next.js", "NestJS", "PostgreSQL 16", "Prisma", "TypeScript"],
    keyFeatures: [
      "E-commerce storefront for the furniture catalog",
      "Admin panel for products and orders",
      "Sales reports for the business",
      "Product statistics dashboard",
    ],
    architectureFlow: ["Next.js Storefront & Admin", "NestJS API", "Prisma", "PostgreSQL 16"],
    repoNote: "Private company repository",
  },
  {
    id: "ecommerce-api-nestjs",
    index: "02",
    title: "E-Commerce API",
    categoryLabel: "Backend Engineering",
    filterCategories: ["Backend"],
    layoutVariant: "backend",
    summary:
      "A modular NestJS backend for an online store, covering the full path from catalog to cart to order, with JWT authentication and validated requests.",
    contribution:
      "Designed and built the API: module structure, MongoDB schemas, authentication, and request validation.",
    problem:
      "A store backend has many connected parts (catalog, cart, orders, users) that have to stay consistent and reject bad input at the door.",
    solution:
      "One NestJS module per domain (auth, users, brands, categories, products, cart, wishlist, orders, transactions), each with its own controllers, services, and validated DTOs on top of Mongoose models.",
    technologies: ["NestJS", "TypeScript", "MongoDB", "Mongoose", "JWT", "class-validator"],
    keyFeatures: [
      "Auth and user modules with JWT and bcrypt",
      "Catalog: brands, categories, and products",
      "Cart and wishlist modules",
      "Orders and transactions modules",
    ],
    architectureFlow: ["Client", "Guards & Validation", "Domain Modules", "Mongoose", "MongoDB"],
    repoUrl: `${github}/E-Commerce`,
  },
  {
    id: "social-media-app-api",
    index: "03",
    title: "Social Media App API",
    categoryLabel: "Backend Engineering",
    filterCategories: ["Backend"],
    layoutVariant: "backend",
    summary:
      "A TypeScript and Express backend for a social platform: users, posts, comments, likes, friendships, messages, and notifications.",
    contribution:
      "Built the backend end to end: module structure, MongoDB models, authentication, and the integrations around it.",
    problem:
      "Social platforms handle connected user content where ownership and permissions must be checked on every request.",
    solution:
      "Modular Express 5 services in TypeScript with Mongoose models and JWT authentication, using Redis, Socket.IO, and S3 file storage alongside the core API.",
    technologies: ["Node.js", "Express 5", "TypeScript", "MongoDB", "Redis", "Socket.IO", "AWS S3"],
    keyFeatures: [
      "Auth and user modules with JWT",
      "Posts, comments, and likes",
      "Friendships and messages modules",
      "Notifications module",
    ],
    architectureFlow: ["Client Request", "Auth Middleware", "Feature Modules", "MongoDB & Redis"],
    repoUrl: `${github}/SocialMediaApp`,
  },
  {
    id: "covid-19-survival-prediction",
    index: "04",
    title: "COVID-19 Survival Prediction Model",
    categoryLabel: "Machine Learning / Data Analytics",
    filterCategories: ["Data & ML"],
    layoutVariant: "ml",
    summary:
      "Statistical analysis and predictive modeling on a 10,000-patient synthetic COVID-19 dataset (Synthea), using clinical indicators to predict survival with interpretable results.",
    contribution:
      "Performed the statistical analysis, prepared the dataset, trained the models, and structured the interpretable outputs.",
    problem:
      "Clinical datasets hold many interacting indicators that need careful statistical exploration before a model's predictions can be trusted or explained.",
    solution:
      "A Python pipeline that explores the clinical indicators statistically, prepares features, and trains survival classification models with interpretable outputs.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Statistical Analysis", "Machine Learning"],
    keyFeatures: [
      "Statistical exploration of clinical indicators",
      "Dataset preparation and feature handling",
      "Survival classification modeling",
      "Focus on interpretable results",
    ],
    pipelineSteps: ["Clinical Dataset", "Statistical EDA", "Feature Prep", "ML Modeling", "Interpretable Output"],
    repoUrl: `${github}/GradProject`,
  },
  {
    id: "fresh-cart-ecommerce",
    index: "05",
    title: "Fresh Cart E-Commerce Application",
    categoryLabel: "Frontend Development",
    filterCategories: ["Frontend"],
    layoutVariant: "frontend",
    summary:
      "A responsive React e-commerce frontend with Redux Toolkit state, TanStack Query data fetching, and validated forms.",
    contribution:
      "Built the React application: component structure, state management, API integration, and forms.",
    problem:
      "E-commerce interfaces need cart, catalog, and session state to stay in sync across many views and screen sizes.",
    solution:
      "Modular React components connected to Redux Toolkit and TanStack Query, with Formik and Yup handling form validation.",
    technologies: ["React", "Redux Toolkit", "TanStack Query", "Tailwind CSS", "Formik & Yup"],
    keyFeatures: [
      "Cart and app state with Redux Toolkit",
      "API data fetching and caching with TanStack Query",
      "Validated forms with Formik and Yup",
      "Responsive layout for desktop and mobile",
    ],
    uiHighlights: ["Responsive Product Grid", "Redux Cart State", "API-Driven Catalog", "Validated Forms"],
    repoUrl: `${github}/Fresh__Cart`,
  },
]

export const additionalProjects: AdditionalProjectItem[] = [
  {
    id: "sarahah-clone",
    title: "Sarahah Clone Application",
    category: "Backend",
    description:
      "Anonymous messaging APIs with user authentication and MongoDB integration.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Authentication"],
    repoUrl: `${github}/Sara7a_App`,
  },
  {
    id: "supermarket-sales-dashboard",
    title: "Supermarket Sales Dashboard",
    category: "Data & ML",
    description:
      "A sales dashboard analyzing supermarket performance and customer behavior from transaction records.",
    technologies: ["Excel", "Data Analysis", "Dashboards"],
    repoUrl: `${github}/Supermarket_Sales_Dashboard`,
  },
  {
    id: "weather-application",
    title: "Weather Application",
    category: "Frontend",
    description:
      "A responsive React app that shows live weather from the OpenWeather API.",
    technologies: ["React", "JavaScript", "OpenWeather API"],
    repoUrl: `${github}/Weather_App`,
  },
]
