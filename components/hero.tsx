"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowDownRight, ArrowUpRight, Database, FileDown, Layers, MapPin, Terminal } from "lucide-react"
import { profile } from "@/lib/data/profile"
import { cn } from "@/lib/utils"

type SystemNodeId = "data" | "code" | "systems"

const systemNodes: Record<
  SystemNodeId,
  {
    code: string
    title: string
    subtitle: string
    stack: string[]
    outputs: string[]
  }
> = {
  data: {
    code: "NODE_01",
    title: "Data & Reporting",
    subtitle: "Analysis, SQL reporting & dashboards",
    stack: ["SQL", "Python", "Pandas", "Power BI"],
    outputs: ["Sales Reports", "Product Statistics", "Interactive Dashboards"],
  },
  code: {
    code: "NODE_02",
    title: "Full-Stack Engineering",
    subtitle: "APIs, databases & responsive interfaces",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "TypeScript"],
    outputs: ["Validated REST APIs", "JWT & Role-Based Auth", "Storefronts & Admin Panels"],
  },
  systems: {
    code: "NODE_03",
    title: "Business Systems",
    subtitle: "Software that fits how a company actually runs",
    stack: ["E-Commerce", "Admin Panels", "Reporting", "Workflows"],
    outputs: ["Catalog & Order Management", "Decision-Ready Reports", "Tools a Team Runs Without a Developer"],
  },
}

export function Hero() {
  const [activeNode, setActiveNode] = useState<SystemNodeId>("data")
  const current = systemNodes[activeNode]

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-border bg-tech-grid"
    >
      {/* Subtle radial vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,color-mix(in_oklab,var(--primary)_10%,transparent),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-14 pb-20 sm:pt-20 sm:pb-28">
        {/* Top Telemetry Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/80 pb-5 mb-10 sm:mb-14">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5 text-foreground">
              <span className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              {profile.fullName.toUpperCase()}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-primary" />
              {profile.location}
            </span>
          </div>
          <div className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground">
            Full Stack Engineer @ Samy Modern
          </div>
        </div>

        {/* Main Hero Grid */}
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10 items-start">
          {/* Editorial Typography Column */}
          <div className="lg:col-span-7 space-y-7">
            <div className="animate-rise inline-flex items-center gap-2 rounded border border-border bg-card/90 px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] text-primary">
              <span>{profile.roleLine}</span>
            </div>

            <h1
              className="animate-rise text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-[-0.035em] leading-[1.02] text-foreground"
              style={{ animationDelay: "90ms" }}
            >
              From{" "}
              <span className="text-primary">Data</span> to Decisions.
              <br />
              From <span className="accent-bar">Code</span> to Systems.
            </h1>

            <p
              className="animate-rise max-w-2xl text-base sm:text-lg leading-relaxed text-muted-foreground"
              style={{ animationDelay: "180ms" }}
            >
              {profile.positioningStatement}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="animate-rise flex flex-wrap items-center gap-3 pt-2" style={{ animationDelay: "270ms" }}>
              <a
                href="#work"
                className="group inline-flex items-center gap-2 rounded bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Explore Selected Work
                <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded border border-border bg-card px-5 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary hover:text-primary"
              >
                Contact Me
              </a>
              <Link
                href="/cv"
                className="inline-flex items-center gap-2 rounded border border-border/80 bg-transparent px-4 py-3 font-mono text-xs text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
              >
                <FileDown className="h-4 w-4 text-primary" />
                Download CV
              </Link>
            </div>

            {/* Socials Strip */}
            <div
              className="animate-rise flex flex-wrap items-center gap-6 pt-4 border-t border-border/70"
              style={{ animationDelay: "360ms" }}
            >
              {profile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith("http") ? "_blank" : undefined}
                  rel={social.href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-primary"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>
          </div>

          {/* Interactive Architecture Identity Module */}
          <div className="animate-rise lg:col-span-5" style={{ animationDelay: "240ms" }}>
            <div className="rounded-lg border border-border bg-card/95 p-5 sm:p-6 shadow-2xl shadow-black/20">
              <div className="flex items-center justify-between border-b border-border pb-3 mb-5">
                <span className="font-mono text-[11px] tracking-widest text-muted-foreground uppercase">
                  SYSTEM.TOPOLOGY // INTERACTIVE
                </span>
                <span className="font-mono text-[11px] text-primary">
                  {current.code}
                </span>
              </div>

              {/* 3-Node Interactive Selector */}
              <div className="grid grid-cols-3 gap-2 mb-5">
                <button
                  type="button"
                  onClick={() => setActiveNode("data")}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded border p-3 text-left transition-all",
                    activeNode === "data"
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-background/60 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  )}
                >
                  <Database className={cn("h-4 w-4", activeNode === "data" ? "text-primary" : "")} />
                  <span className="font-mono text-[11px] font-semibold tracking-wider">DATA</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveNode("code")}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded border p-3 text-left transition-all",
                    activeNode === "code"
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-background/60 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  )}
                >
                  <Terminal className={cn("h-4 w-4", activeNode === "code" ? "text-primary" : "")} />
                  <span className="font-mono text-[11px] font-semibold tracking-wider">CODE</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveNode("systems")}
                  className={cn(
                    "flex flex-col items-start gap-1.5 rounded border p-3 text-left transition-all",
                    activeNode === "systems"
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-background/60 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
                  )}
                >
                  <Layers className={cn("h-4 w-4", activeNode === "systems" ? "text-primary" : "")} />
                  <span className="font-mono text-[11px] font-semibold tracking-wider">SYSTEMS</span>
                </button>
              </div>

              {/* Animated SVG Signal Flow */}
              <div className="mb-5 rounded border border-border/80 bg-background/80 p-3">
                <svg
                  viewBox="0 0 360 56"
                  className="w-full h-12"
                  role="img"
                  aria-label="Data, Code, and Systems signal flow diagram"
                >
                  <line
                    x1="44"
                    y1="28"
                    x2="176"
                    y2="28"
                    stroke="currentColor"
                    className="text-border"
                    strokeWidth="2"
                  />
                  <line
                    x1="184"
                    y1="28"
                    x2="316"
                    y2="28"
                    stroke="currentColor"
                    className="text-border"
                    strokeWidth="2"
                  />
                  <line
                    x1="44"
                    y1="28"
                    x2="316"
                    y2="28"
                    stroke="var(--primary)"
                    strokeWidth="2"
                    className="animate-flow-line"
                  />
                  <circle
                    cx="44"
                    cy="28"
                    r={activeNode === "data" ? "8" : "5"}
                    fill={activeNode === "data" ? "var(--primary)" : "var(--muted-foreground)"}
                  />
                  <circle
                    cx="180"
                    cy="28"
                    r={activeNode === "code" ? "8" : "5"}
                    fill={activeNode === "code" ? "var(--primary)" : "var(--muted-foreground)"}
                  />
                  <circle
                    cx="316"
                    cy="28"
                    r={activeNode === "systems" ? "8" : "5"}
                    fill={activeNode === "systems" ? "var(--primary)" : "var(--muted-foreground)"}
                  />
                </svg>
              </div>

              {/* Active Node Inspection */}
              <div key={activeNode} className="animate-fade-in space-y-4">
                <div>
                  <h2 className="text-lg font-semibold text-foreground">{current.title}</h2>
                  <p className="text-xs text-muted-foreground mt-1">{current.subtitle}</p>
                </div>

                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-2">
                    Core Stack
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {current.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded border border-border bg-secondary px-2.5 py-1 font-mono text-[11px] text-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-border/70">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-muted-foreground mb-2">
                    Practical Outputs
                  </div>
                  <ul className="space-y-1.5">
                    {current.outputs.map((out) => (
                      <li key={out} className="flex items-center gap-2 text-xs text-foreground/90">
                        <span className="h-1 w-1 rounded-full bg-primary shrink-0" />
                        {out}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
