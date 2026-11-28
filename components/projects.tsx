"use client"

import { useState } from "react"
import { ArrowRight, ChevronDown, ChevronUp, Code2, Database, ExternalLink, Github, Layout, LineChart } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import {
  additionalProjects,
  featuredProjects,
  type ProjectCaseStudy,
  type ProjectFilterCategory,
} from "@/lib/data/projects"
import { cn } from "@/lib/utils"

const filterCategories: ProjectFilterCategory[] = [
  "All",
  "Full-Stack",
  "Backend",
  "Frontend",
  "Data & ML",
]

function ProjectVisualPreview({ project }: { project: ProjectCaseStudy }) {
  if (project.layoutVariant === "backend" && project.architectureFlow) {
    return (
      <div className="rounded-lg border border-border bg-background/85 p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-border/70 pb-2.5 mb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            ARCHITECTURE FLOW
          </span>
          <Database className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {project.architectureFlow.map((node, i) => (
            <div key={node} className="flex items-center gap-2">
              <div className="rounded border border-border bg-card px-3 py-2 font-mono text-xs text-foreground">
                {node}
              </div>
              {i < project.architectureFlow!.length - 1 && (
                <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    )
  }

  if ((project.layoutVariant === "analytics" || project.layoutVariant === "ml") && project.pipelineSteps) {
    return (
      <div className="rounded-lg border border-border bg-background/85 p-4 sm:p-5">
        <div className="flex items-center justify-between border-b border-border/70 pb-2.5 mb-4">
          <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
            {project.layoutVariant === "ml" ? "ML MODELING PIPELINE" : "ANALYTICAL BI PIPELINE"}
          </span>
          <LineChart className="h-3.5 w-3.5 text-primary" />
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {project.pipelineSteps.map((step, i) => (
            <div key={step} className="rounded border border-border bg-card p-2.5">
              <div className="font-mono text-[10px] text-primary mb-1">0{i + 1}</div>
              <div className="text-xs font-medium text-foreground leading-snug">{step}</div>
            </div>
          ))}
        </div>
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border bg-background/85 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-border/70 pb-2.5 mb-4">
        <span className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground">
          FRONTEND INTERFACE ARCHITECTURE
        </span>
        <Layout className="h-3.5 w-3.5 text-primary" />
      </div>
      <div className="grid grid-cols-2 gap-2.5">
        {(project.uiHighlights ?? []).map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded border border-border bg-card px-3 py-2.5 text-xs text-foreground"
          >
            <Code2 className="h-3.5 w-3.5 text-primary shrink-0" />
            <span>{item}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export function Projects() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>("All")
  const [expandedId, setExpandedId] = useState<string | null>("samy-modern-platform")
  const [showAdditional, setShowAdditional] = useState(false)

  const filteredProjects = featuredProjects.filter((project) =>
    activeFilter === "All" ? true : project.filterCategories.includes(activeFilter)
  )

  return (
    <section id="work" className="py-20 sm:py-28 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                01 // SELECTED WORK
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Systems, APIs &amp; Analytics
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted-foreground">
                Production work first, then the backend, frontend, and data projects behind it. Every public project links to its code.
              </p>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects by category">
              {filterCategories.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === category}
                  onClick={() => setActiveFilter(category)}
                  className={cn(
                    "rounded border px-3.5 py-2 font-mono text-xs transition-colors",
                    activeFilter === category
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-card text-muted-foreground hover:text-foreground hover:border-foreground/40"
                  )}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Featured Case Studies */}
        <div className="space-y-8">
          {filteredProjects.map((project, idx) => {
            const isExpanded = expandedId === project.id
            return (
              <Reveal key={project.id} delayMs={Math.min(idx * 50, 200)}>
                <article className="hover-lift rounded-xl border border-border bg-card/90 p-6 sm:p-8 hover:border-primary/40">
                  <div className="grid gap-8 lg:grid-cols-12 items-start">
                    {/* Left Info Column */}
                    <div className="lg:col-span-6 space-y-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-bold text-primary">
                          PROJECT {project.index}
                        </span>
                        <span className="text-border">/</span>
                        <span className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                          {project.categoryLabel}
                        </span>
                        {project.status && (
                          <span className="rounded border border-primary/40 bg-primary/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-primary">
                            {project.status}
                          </span>
                        )}
                      </div>

                      <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-foreground">
                        {project.title}
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-muted-foreground">
                        {project.summary}
                      </p>

                      {/* Tech Tags */}
                      <div className="flex flex-wrap gap-1.5">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="rounded border border-border bg-background/70 px-2.5 py-1 font-mono text-[11px] text-foreground/90"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Action Row */}
                      <div className="flex flex-wrap items-center gap-3 pt-2">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : project.id)}
                          className="inline-flex items-center gap-2 rounded border border-primary/50 bg-primary/10 px-4 py-2 font-mono text-xs font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                        >
                          {isExpanded ? "Hide Case Study" : "Inspect Case Study"}
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                        </button>

                        {project.repoUrl ? (
                          <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:border-primary hover:text-primary"
                          >
                            <Github className="h-3.5 w-3.5" />
                            GitHub
                          </a>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded border border-border/60 bg-background/40 px-3 py-2 font-mono text-[11px] text-muted-foreground">
                            <Github className="h-3.5 w-3.5" />
                            {project.repoNote ?? "Code available on request"}
                          </span>
                        )}

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-3.5 py-2 font-mono text-xs text-foreground hover:border-primary hover:text-primary"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            Live Demo
                          </a>
                        )}
                      </div>
                    </div>

                    {/* Right Visual & Features Column */}
                    <div className="lg:col-span-6 space-y-4">
                      <ProjectVisualPreview project={project} />

                      <div className="rounded-lg border border-border/80 bg-background/50 p-4">
                        <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-2.5">
                          Key Capabilities
                        </div>
                        <ul className="grid gap-2 sm:grid-cols-2">
                          {project.keyFeatures.map((feat) => (
                            <li key={feat} className="flex items-start gap-2 text-xs text-foreground/90">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-primary shrink-0" />
                              <span>{feat}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Expandable Case Study Details */}
                  {isExpanded && (
                    <div className="animate-fade-in mt-8 pt-6 border-t border-border grid gap-6 md:grid-cols-3">
                      <div className="space-y-1.5">
                        <div className="font-mono text-[11px] tracking-widest uppercase text-primary">
                          Problem
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <div className="font-mono text-[11px] tracking-widest uppercase text-primary">
                          Solution
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <div className="font-mono text-[11px] tracking-widest uppercase text-primary">
                          My Contribution
                        </div>
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {project.contribution}
                        </p>
                      </div>
                    </div>
                  )}
                </article>
              </Reveal>
            )
          })}
        </div>

        {/* Expandable Additional Projects */}
        <div className="mt-12">
          <button
            type="button"
            onClick={() => setShowAdditional((prev) => !prev)}
            className="w-full flex items-center justify-between rounded-lg border border-border bg-card px-6 py-4 text-left transition-colors hover:border-primary/60"
          >
            <div>
              <div className="font-mono text-xs text-primary">MORE PROJECTS</div>
              <div className="text-base font-semibold text-foreground mt-0.5">
                {additionalProjects.map((item) => item.title).join(", ")}
              </div>
            </div>
            <span className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground">
              {showAdditional ? "Collapse" : `Expand (${additionalProjects.length})`}
              {showAdditional ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </span>
          </button>

          {showAdditional && (
            <div className="animate-fade-in mt-4 grid gap-4 sm:grid-cols-2">
              {additionalProjects.map((item) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-border bg-card/70 p-5 flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                        {item.category}
                      </span>
                      {item.repoUrl && (
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground hover:border-primary hover:text-primary"
                        >
                          <Github className="h-3 w-3" />
                          GitHub
                        </a>
                      )}
                    </div>
                    <h4 className="text-lg font-semibold text-foreground">{item.title}</h4>
                    <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((t) => (
                      <span
                        key={t}
                        className="rounded border border-border bg-background px-2 py-0.5 font-mono text-[11px] text-foreground/80"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
