import { ArrowRight, Building2, HeartPulse, Workflow } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { enterprisePillars } from "@/lib/data/experience"

const processFlow = ["BUSINESS PROCESS", "DATA", "SYSTEMS", "DECISIONS"]

const icons = [Building2, HeartPulse, Workflow]

export function EnterpriseSystems() {
  return (
    <section className="py-20 sm:py-28 border-b border-border bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                06 // ENTERPRISE &amp; BUSINESS SYSTEMS
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Where Operations, Data &amp; Software Converge
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                Working inside petroleum production and healthcare environments shaped how I build
                software: systems only matter when they fit real operational workflows.
              </p>
            </div>

            {/* Flow Strip */}
            <div className="flex flex-wrap items-center gap-2 rounded-lg border border-border bg-card px-4 py-3">
              {processFlow.map((step, idx) => (
                <div key={step} className="flex items-center gap-2">
                  <span className="font-mono text-[11px] font-semibold tracking-wider text-foreground">
                    {step}
                  </span>
                  {idx < processFlow.length - 1 && (
                    <ArrowRight className="h-3.5 w-3.5 text-primary shrink-0" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {enterprisePillars.map((pillar, idx) => {
            const Icon = icons[idx] ?? Workflow
            return (
              <Reveal key={pillar.code} delayMs={idx * 70}>
                <div className="h-full rounded-xl border border-border bg-card p-6 sm:p-7 flex flex-col justify-between transition-colors hover:border-primary/50">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="font-mono text-xs text-primary">{pillar.code}</span>
                      <Icon className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-1.5">
                      {pillar.environment}
                    </h3>
                    <div className="font-mono text-[11px] text-primary/90 mb-4">
                      {pillar.organizations}
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {pillar.focus}
                    </p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
