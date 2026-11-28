import { GraduationCap, Briefcase } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { educationList, experiences } from "@/lib/data/experience"
import { cn } from "@/lib/utils"

export function Experience() {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-border bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-14">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              08 // CAREER EVOLUTION &amp; EDUCATION
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              From Operational Floors to Data &amp; Software Systems
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              A progression from high-volume customer records and industrial production reporting
              into healthcare information systems, data analytics, and software engineering.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Experience Timeline */}
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-muted-foreground mb-2">
              <Briefcase className="h-4 w-4 text-primary" />
              <span>Professional Experience</span>
            </div>

            <div className="relative pl-6 sm:pl-8 border-l border-border space-y-8">
              {experiences.map((exp, idx) => (
                <Reveal key={exp.id} delayMs={idx * 60}>
                  <div className="relative">
                    {/* Timeline Node */}
                    <span className="absolute -left-[29px] sm:-left-[37px] top-1.5 h-3 w-3 rounded-full border-2 border-primary bg-background" />

                    <div className="rounded-xl border border-border bg-card p-5 sm:p-6 transition-colors hover:border-primary/50">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-mono text-[10px] tracking-widest uppercase text-primary">
                          {exp.domainTag}
                        </span>
                        <span className="font-mono text-xs text-muted-foreground">
                          {exp.period}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-bold text-foreground">
                        {exp.role}
                      </h3>
                      <div className="text-sm font-medium text-foreground/80 mt-0.5 mb-3">
                        {exp.organization}
                      </div>

                      <ul className="space-y-1.5 mb-4">
                        {exp.highlights.map((item) => (
                          <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                            <span className="mt-2 h-1 w-1 rounded-full bg-primary shrink-0" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="pt-3 border-t border-border/70 font-mono text-[11px] text-foreground/75">
                        Trajectory: {exp.evolutionNote}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Education & Achievements */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-widest uppercase text-muted-foreground mb-2">
              <GraduationCap className="h-4 w-4 text-primary" />
              <span>Education &amp; Training</span>
            </div>

            <div className="space-y-4">
              {educationList.map((edu, idx) => (
                <Reveal key={edu.id} delayMs={idx * 80}>
                  <div
                    className={cn(
                      "rounded-xl border p-5 sm:p-6",
                      edu.isPlaceholder
                        ? "border-dashed border-border bg-card/50"
                        : "border-border bg-card"
                    )}
                  >
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span
                        className={cn(
                          "rounded border px-2 py-0.5 font-mono text-[10px]",
                          edu.isPlaceholder
                            ? "border-border bg-background text-muted-foreground"
                            : "border-primary/40 bg-primary/10 text-primary"
                        )}
                      >
                        {edu.status}
                      </span>
                      <span className="font-mono text-xs text-muted-foreground">{edu.period}</span>
                    </div>

                    <h3 className="text-lg font-bold text-foreground">{edu.degree}</h3>
                    <div className="text-sm text-foreground/80 mt-1 mb-3">{edu.institution}</div>

                    <ul className="space-y-1.5">
                      {edu.details.map((d) => (
                        <li key={d} className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                          {d}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
