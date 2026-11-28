export type ProjectFilterCategory =
  | "All"
  | "Data Analytics"
  | "Backend"
  | "Frontend"
  | "Machine Learning"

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
  repoUrl?: string
  liveUrl?: string
  verificationNote?: string
}

export interface AdditionalProjectItem {
  id: string
  title: string
  category: Exclude<ProjectFilterCategory, "All">
  description: string
  technologies: string[]
  source: "cv" | "previous-portfolio"
  sourceLabel: string
  repoUrl?: string
  liveUrl?: string
}

export const featuredProjects: ProjectCaseStudy[] = [
  {
    id: "course-management-system",
    index: "01",
    title: "Course Management System",
    categoryLabel: "Backend Development",
    filterCategories: ["Backend"],
    layoutVariant: "backend",
    summary:
      "A structured backend service built with Node.js, Express.js, and MongoDB to power user authentication, role-aware authorization, course enrollment, and RESTful resource management.",
    contribution:
      "Designed and implemented the backend services, database schemas, authentication middleware, authorization checks, and enrollment REST APIs.",
    problem:
      "Managing courses, learners, and enrollments requires clear separation between public catalog access, authenticated student actions, and protected administrative operations.",
    solution:
      "Architected an MVC-inspired Express.js REST API backed by MongoDB, enforcing token-based authentication and role-aware authorization before executing enrollment and course business logic.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST APIs", "JWT Authentication"],
    keyFeatures: [
      "User registration & token-based authentication",
      "Role-aware authorization for course & user routes",
      "Course creation, listing, and enrollment workflows",
      "Structured REST API endpoints with MongoDB persistence",
    ],
    architectureFlow: ["Client", "API Routes", "Authentication", "Business Logic", "MongoDB"],
    // repoUrl: "https://github.com/your-handle/course-management-system",
  },
  {
    id: "social-media-platform-api",
    index: "02",
    title: "Social Media Platform API",
    categoryLabel: "Backend Engineering",
    filterCategories: ["Backend"],
    layoutVariant: "backend",
    summary:
      "Backend engineering project supporting core social interactions—users, posts, comments, and likes—secured with JWT authentication and role-based authorization.",
    contribution:
      "Built the end-to-end backend API layer, relational document references in MongoDB, JWT auth flow, and role-based access control.",
    problem:
      "Social platforms handle interconnected user-generated content where ownership, permissions, and interaction consistency must be enforced on every request.",
    solution:
      "Implemented modular Express.js controllers and Mongoose models for users, posts, comments, and likes, paired with JWT verification and role-based authorization middleware.",
    technologies: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Mongoose",
      "JWT Authentication",
      "Role-Based Authorization",
    ],
    keyFeatures: [
      "User profiles & JWT-secured session tokens",
      "Post publishing, editing, and feed retrieval",
      "Nested comments and like/unlike interaction endpoints",
      "Role-based authorization & ownership validation",
    ],
    architectureFlow: ["Client Request", "JWT Auth Guard", "Role Middleware", "Content Controllers", "MongoDB"],
  },
  {
    id: "book-store-management-system",
    index: "03",
    title: "Book Store Management System",
    categoryLabel: "Backend Development",
    filterCategories: ["Backend"],
    layoutVariant: "backend",
    summary:
      "An API and database-oriented backend system managing books, categories, users, and orders with structured validation, centralized error handling, and database optimization.",
    contribution:
      "Developed the RESTful APIs, request validation rules, error-handling pipeline, and MongoDB query optimization.",
    problem:
      "Inventory, category hierarchies, and order records can easily degrade in reliability and query speed without strict input validation and intentional schema design.",
    solution:
      "Built dedicated RESTful endpoints for books, categories, users, and orders, applying schema validation, centralized error handling, and database optimization techniques.",
    technologies: ["Node.js", "Express.js", "MongoDB", "RESTful APIs", "API Validation", "Error Handling"],
    keyFeatures: [
      "RESTful CRUD for books, categories, users, and orders",
      "Input validation to prevent malformed payloads",
      "Centralized error handling with consistent responses",
      "Database optimization techniques for catalog queries",
    ],
    architectureFlow: ["REST Client", "Validation Layer", "Order & Catalog Logic", "Error Handler", "MongoDB"],
  },
  {
    id: "fresh-cart-ecommerce",
    index: "04",
    title: "Fresh Cart E-Commerce Application",
    categoryLabel: "Frontend Development",
    filterCategories: ["Frontend"],
    layoutVariant: "frontend",
    summary:
      "A responsive React.js e-commerce frontend featuring centralized Redux Toolkit state management, live API integration, and a structured shopping experience.",
    contribution:
      "Developed the responsive React.js application, component organization, Redux Toolkit state flows, and REST API integration.",
    problem:
      "E-commerce interfaces require synchronized cart, product catalog, and user session state across multiple views and screen sizes.",
    solution:
      "Organized modular React components connected to Redux Toolkit slices and API integration services to keep catalog browsing and cart state predictable and responsive.",
    technologies: ["React.js", "Redux Toolkit", "Tailwind CSS", "API Integration", "Responsive Design"],
    keyFeatures: [
      "Centralized cart & application state via Redux Toolkit",
      "Asynchronous product & catalog API integration",
      "Modular, reusable React component architecture",
      "Responsive layout adapted for desktop and mobile viewports",
    ],
    uiHighlights: [
      "Responsive Product Grid",
      "Redux Cart State Sync",
      "API-Driven Catalog",
      "Component Modularity",
    ],
  },
  {
    id: "supermarket-sales-dashboard",
    index: "05",
    title: "Supermarket Sales Dashboard",
    categoryLabel: "Data Analytics / Business Intelligence",
    filterCategories: ["Data Analytics"],
    layoutVariant: "analytics",
    summary:
      "An interactive Power BI dashboard built to analyze supermarket sales performance and customer behavior through structured business intelligence visuals.",
    contribution:
      "Cleaned and modeled retail sales data and designed interactive Power BI views for performance and customer behavior analysis.",
    problem:
      "Raw transaction logs make it difficult for retail stakeholders to spot category performance shifts, branch trends, and customer purchasing behavior.",
    solution:
      "Transformed transactional sales records into an interactive Power BI report with filterable views highlighting sales performance and customer patterns.",
    technologies: ["Power BI", "Data Analysis", "Business Intelligence", "Data Visualization"],
    keyFeatures: [
      "Interactive sales performance overview",
      "Customer behavior & purchasing pattern breakdown",
      "Dynamic filtering across categories and segments",
      "Business-ready visual storytelling",
    ],
    pipelineSteps: ["Sales Records", "Data Modeling", "KPI Measures", "Power BI Visuals", "Business Insights"],
  },
  {
    id: "covid-19-survival-prediction",
    index: "06",
    title: "COVID-19 Survival Prediction Model",
    categoryLabel: "Machine Learning / Data Analytics",
    filterCategories: ["Machine Learning", "Data Analytics"],
    layoutVariant: "ml",
    summary:
      "Predictive modeling and statistical analysis on healthcare datasets using clinical indicators and machine learning techniques to generate interpretable results.",
    contribution:
      "Performed statistical analysis on clinical indicators, prepared healthcare datasets, trained predictive models, and structured interpretable outputs.",
    problem:
      "Clinical datasets contain multi-factor indicators that require careful statistical exploration before training interpretable predictive models.",
    solution:
      "Combined exploratory statistical analysis with Python machine learning workflows to evaluate clinical indicators and surface interpretable survival predictions.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Statistical Analysis", "Machine Learning"],
    keyFeatures: [
      "Statistical exploration of clinical indicators",
      "Healthcare dataset preparation & feature handling",
      "Machine learning classification modeling",
      "Focus on interpretable analytical results",
    ],
    pipelineSteps: ["Clinical Dataset", "Statistical EDA", "Feature Prep", "ML Modeling", "Interpretable Output"],
  },
  {
    id: "sales-forecasting-python",
    index: "07",
    title: "Sales Forecasting",
    categoryLabel: "Data Analytics / Predictive Modeling",
    filterCategories: ["Data Analytics", "Machine Learning"],
    layoutVariant: "analytics",
    summary:
      "Python-based regression and forecasting workflow designed to explore historical sales behavior and predict future sales trends.",
    contribution:
      "Analyzed historical sales series, implemented regression and forecasting models in Python, and visualized projected trends.",
    problem:
      "Planning inventory and revenue targets without quantitative trend estimation leaves teams reactive to seasonal and historical fluctuations.",
    solution:
      "Built a Python regression and forecasting pipeline that explores historical sales patterns and models future trend trajectories.",
    technologies: ["Python", "Pandas", "Scikit-learn", "Regression", "Forecasting", "Matplotlib"],
    keyFeatures: [
      "Historical sales trend exploration",
      "Regression-based predictive modeling",
      "Future trend forecasting workflow",
      "Visual comparison of historical vs. projected patterns",
    ],
    pipelineSteps: ["Historical Sales", "Trend Exploration", "Feature Engineering", "Regression Model", "Forecast"],
  },
  {
    id: "weather-application",
    index: "08",
    title: "Weather Application",
    categoryLabel: "Frontend Development / API Integration",
    filterCategories: ["Frontend"],
    layoutVariant: "frontend",
    summary:
      "A responsive React.js web application consuming the OpenWeather API to deliver real-time weather updates through a clean, accessible interface.",
    contribution:
      "Built the React.js interface, asynchronous OpenWeather API integration, and responsive weather display.",
    problem:
      "Presenting live meteorological data clearly requires handling asynchronous API states, location queries, and responsive layout hierarchy.",
    solution:
      "Integrated OpenWeather API endpoints into a lightweight React.js frontend with clean state handling and responsive weather cards.",
    technologies: ["React.js", "JavaScript", "OpenWeather API", "Responsive Design"],
    keyFeatures: [
      "Real-time weather updates via OpenWeather API",
      "Asynchronous fetch & error state handling",
      "Clean, responsive weather interface",
      "Fast, lightweight client-side rendering",
    ],
    uiHighlights: [
      "Live OpenWeather Sync",
      "Async State Handling",
      "Responsive Weather UI",
      "Clean Data Readout",
    ],
  },
]

export const additionalProjects: AdditionalProjectItem[] = [
  {
    id: "blog-application",
    title: "Blog Application",
    category: "Backend",
    description:
      "Developed secure backend APIs for blog creation, content management, and user comments.",
    technologies: ["Node.js", "Express.js", "MongoDB", "REST APIs", "Authentication"],
    source: "cv",
    sourceLabel: "Verified in CV",
  },
  {
    id: "sarahah-clone",
    title: "Sarahah Clone Application",
    category: "Backend",
    description:
      "Built anonymous messaging APIs with user authentication and MongoDB integration.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Authentication"],
    source: "cv",
    sourceLabel: "Verified in CV",
  },
  {
    id: "flight-data-analysis",
    title: "Flight Data Analysis",
    category: "Data Analytics",
    description:
      "Python-based exploratory analysis identifying flight delay patterns and peak traffic times.",
    technologies: ["Python", "Pandas", "Data Visualization"],
    source: "previous-portfolio",
    sourceLabel: "Featured on previous portfolio",
  },
  {
    id: "hr-analytics-dashboard",
    title: "HR Analytics Dashboard",
    category: "Data Analytics",
    description:
      "Power BI report monitoring employee turnover, satisfaction, and hiring metrics.",
    technologies: ["Power BI", "HR Analytics", "KPI Tracking"],
    source: "previous-portfolio",
    sourceLabel: "Featured on previous portfolio",
  },
]
