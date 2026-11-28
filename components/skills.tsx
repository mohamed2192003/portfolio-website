"use client"

import { useState } from "react"
import { Reveal } from "@/components/motion/reveal"
import { skillDomains, type SkillDomain, type SkillTier } from "@/lib/data/skills"
import { cn } from "@/lib/utils"

const tierStyles: Record<SkillTier, string> = {
  "Experienced Through Projects": "border-primary/50 bg-primary/10 text-primary",
  "Hands-On": "border-signal/50 bg-signal/10 text-signal",
  "Familiar With": "border-border bg-secondary text-foreground/80",
  "Currently Exploring": "border-border bg-muted text-muted-foreground",
}

export function Skills() {
  const [selectedDomain, setSelectedDomain] = useState<SkillDomain["id"] | "all">("all")
  const [selectedTier, setSelectedTier] = useState<SkillTier | "all">("all")

  const visibleDomains = skillDomains
    .filter((d) => selectedDomain === "all" || d.id === selectedDomain)
    .map((d) => ({
      ...d,
      skills: d.skills.filter((s) => selectedTier === "all" || s.tier === selectedTier),
    }))
    .filter((d) => d.skills.length > 0)

  const tierOptions: Array<SkillTier | "all"> = [
    "all",
    "Experienced Through Projects",
    "Hands-On",
    "Familiar With",
  ]

  return (
    <section id="skills" className="py-20 sm:py-28 border-b border-border bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                02 // TECHNICAL ECOSYSTEM
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Skills Grounded in Practice
              </h2>
              <p className="mt-2 max-w-2xl text-sm sm:text-base text-muted-foreground">
                Organized by engineering domain and verified experience level—no arbitrary percentage bars.
              </p>
            </div>

            {/* Domain Filter */}
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedDomain("all")}
                className={cn(
                  "rounded border px-3 py-1.5 font-mono text-xs transition-colors",
                  selectedDomain === "all"
                    ? "border-primary bg-primary text-primary-foreground font-semibold"
                    : "border-border bg-card text-muted-foreground hover:text-foreground"
                )}
              >
                All Domains
              </button>
              {skillDomains.map((domain) => (
                <button
                  key={domain.id}
                  type="button"
                  onClick={() => setSelectedDomain(domain.id)}
                  className={cn(
                    "rounded border px-3 py-1.5 font-mono text-xs transition-colors",
                    selectedDomain === domain.id
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-card text-muted-foreground hover:text-foreground"
                  )}
                >
                  {domain.title}
                </button>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Tier Filter Bar */}
        <Reveal delayMs={60}>
          <div className="flex flex-wrap items-center gap-2 mb-10 pb-6 border-b border-border/80">
            <span className="font-mono text-[11px] tracking-widest uppercase text-muted-foreground mr-2">
              EXPERIENCE TIER:
            </span>
            {tierOptions.map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setSelectedTier(tier)}
                className={cn(
                  "rounded-full border px-3 py-1 font-mono text-[11px] transition-colors",
                  selectedTier === tier
                    ? "border-primary bg-primary/15 text-primary"
                    : "border-border bg-card/60 text-muted-foreground hover:text-foreground"
                )}
              >
                {tier === "all" ? "All Levels" : tier}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Domains Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {visibleDomains.map((domain, idx) => (
            <Reveal key={domain.id} delayMs={idx * 70}>
              <div className="h-full rounded-lg border border-border bg-card p-6 sm:p-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <span className="font-mono text-[11px] tracking-widest text-primary">
                      {domain.code}
                    </span>
                    <span className="font-mono text-[11px] text-muted-foreground">
                      {domain.skills.length} items
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground">{domain.title}</h3>
                  <p className="text-sm text-muted-foreground mt-1 mb-5">{domain.summary}</p>

                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {domain.skills.map((skill) => (
                      <div
                        key={skill.name}
                        className="rounded border border-border/80 bg-background/60 p-3 transition-colors hover:border-primary/40"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span className="text-sm font-medium text-foreground">{skill.name}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-muted-foreground leading-snug">
                          {skill.context}
                        </p>
                        <span
                          className={cn(
                            "mt-2 inline-block rounded border px-2 py-0.5 font-mono text-[10px]",
                            tierStyles[skill.tier]
                          )}
                        >
                          {skill.tier}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
