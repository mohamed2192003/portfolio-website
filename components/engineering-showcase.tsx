"use client"

import { useState } from "react"
import { ArrowRight, CheckCircle2, Lock, Server, ShieldCheck } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

interface ArchitectureLayer {
  id: string
  index: string
  name: string
  role: string
  responsibilities: string[]
  appliedIn: string[]
  snippet: string
}

const layers: ArchitectureLayer[] = [
  {
    id: "frontend",
    index: "01",
    name: "Frontend",
    role: "Client & API Consumer",
    responsibilities: [
      "Dispatches structured REST requests with auth headers",
      "Manages client state (React.js, Redux Toolkit) & async loading states",
      "Handles responsive UI feedback and validation errors",
    ],
    appliedIn: ["Fresh Cart E-Commerce", "Weather Application"],
    snippet: "GET /api/v1/courses  •  Authorization: Bearer <JWT>",
  },
  {
    id: "routes",
    index: "02",
    name: "API Routes",
    role: "Express.js Resource Routing",
    responsibilities: [
      "Maps clean RESTful endpoints (/users, /posts, /books, /orders)",
      "Separates public endpoints from protected resource routers",
      "Composes route-level middleware chains cleanly",
    ],
    appliedIn: ["Course Management System", "Book Store Management", "Social Media API"],
    snippet: "router.post('/enroll', authMiddleware, validate(enrollSchema), enrollCourse)",
  },
  {
    id: "middleware",
    index: "03",
    name: "Middleware",
    role: "Auth, Roles & Validation",
    responsibilities: [
      "Verifies JWT signatures and attaches authenticated user context",
      "Enforces Role-Based Authorization (RBAC) & resource ownership",
      "Validates request payloads before reaching business logic",
    ],
    appliedIn: ["Social Media Platform API", "Course Management System", "Blog Application"],
    snippet: "verifyJWT() -> authorizeRoles('admin', 'instructor') -> validateBody()",
  },
  {
    id: "controllers",
    index: "04",
    name: "Controllers",
    role: "MVC Request Orchestration",
    responsibilities: [
      "Extracts validated params, queries, and body fields",
      "Coordinates domain operations and shapes consistent HTTP responses",
      "Forwards unexpected failures to centralized error-handling middleware",
    ],
    appliedIn: ["Course Management System", "Book Store Management", "Sarahah Clone"],
    snippet: "res.status(201).json({ status: 'success', data: enrollment })",
  },
  {
    id: "services",
    index: "05",
    name: "Services",
    role: "Business Logic & Error Handling",
    responsibilities: [
      "Encapsulates domain rules (enrollment checks, order totals, social interactions)",
      "Keeps controllers thin and testable",
      "Applies structured error classes for predictable API responses",
    ],
    appliedIn: ["Book Store Management", "Social Media Platform API"],
    snippet: "if (!course.isAvailable) throw new AppError('Course unavailable', 400)",
  },
  {
    id: "database",
    index: "06",
    name: "Database",
    role: "MongoDB & Mongoose ODM",
    responsibilities: [
      "Models structured schemas, references, and relationships",
      "Executes CRUD operations with schema-level constraints",
      "Applies query optimization for catalog, user, and order lookups",
    ],
    appliedIn: ["Course Management", "Social Media API", "Book Store", "Blog & Sarahah"],
    snippet: "mongoose.Schema({ userId: ObjectId, role: String }, { timestamps: true })",
  },
]

export function EngineeringShowcase() {
  const [activeLayerId, setActiveLayerId] = useState<string>("middleware")
  const activeLayer = layers.find((l) => l.id === activeLayerId) ?? layers[0]

  return (
    <section id="engineering" className="py-20 sm:py-28 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                05 // BACKEND &amp; SYSTEMS ENGINEERING
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Structured Request Lifecycle &amp; MVC Architecture
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                Inspect how requests flow through my Node.js, Express.js, and MongoDB backend projects—from
                API routing and JWT middleware to controllers, validation, and database operations.
              </p>
            </div>

            <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-3 py-1.5">
                <Lock className="h-3.5 w-3.5 text-primary" />
                JWT &amp; RBAC
              </span>
              <span className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-3 py-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-primary" />
                API Validation
              </span>
            </div>
          </div>
        </Reveal>

        {/* Interactive Request Pipeline */}
        <Reveal delayMs={60}>
          <div className="rounded-xl border border-border bg-card p-5 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 pb-6 border-b border-border">
              {layers.map((layer, idx) => {
                const isSelected = layer.id === activeLayer.id
                return (
                  <div key={layer.id} className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveLayerId(layer.id)}
                      className={cn(
                        "rounded-lg border px-3.5 py-2.5 text-left transition-all",
                        isSelected
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background/70 text-foreground hover:border-primary/60"
                      )}
                    >
                      <div
                        className={cn(
                          "font-mono text-[10px]",
                          isSelected ? "text-primary-foreground/80" : "text-primary"
                        )}
                      >
                        {layer.index}
                      </div>
                      <div className="font-mono text-xs font-semibold">{layer.name}</div>
                    </button>
                    {idx < layers.length - 1 && (
                      <ArrowRight className="h-4 w-4 text-muted-foreground shrink-0 hidden sm:block" />
                    )}
                  </div>
                )
              })}
            </div>

            {/* Active Layer Inspection Panel */}
            <div className="mt-6 grid gap-8 lg:grid-cols-12 items-start">
              <div className="lg:col-span-7 space-y-5">
                <div className="flex items-center gap-3">
                  <Server className="h-5 w-5 text-primary" />
                  <div>
                    <div className="font-mono text-xs text-primary">
                      LAYER {activeLayer.index} // {activeLayer.name.toUpperCase()}
                    </div>
                    <h3 className="text-xl font-bold text-foreground">{activeLayer.role}</h3>
                  </div>
                </div>

                <ul className="space-y-3">
                  {activeLayer.responsibilities.map((resp) => (
                    <li key={resp} className="flex items-start gap-2.5 text-sm text-muted-foreground">
                      <CheckCircle2 className="h-4 w-4 text-primary shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5 space-y-4">
                <div className="rounded-lg border border-border bg-background p-4">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-2">
                    ARCHITECTURAL PATTERN
                  </div>
                  <code className="block font-mono text-xs text-primary break-all leading-relaxed">
                    {activeLayer.snippet}
                  </code>
                </div>

                <div className="rounded-lg border border-border bg-background/60 p-4">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-2.5">
                    APPLIED IN PROJECTS
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {activeLayer.appliedIn.map((proj) => (
                      <span
                        key={proj}
                        className="rounded border border-border bg-card px-2.5 py-1 font-mono text-[11px] text-foreground"
                      >
                        {proj}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
