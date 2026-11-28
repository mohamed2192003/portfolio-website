import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { CvPrintButton } from "@/components/cv-print-button"
import { profile } from "@/lib/data/profile"
import { educationList, experiences } from "@/lib/data/experience"
import { skillDomains } from "@/lib/data/skills"
import { featuredProjects } from "@/lib/data/projects"

export default function CvPage() {
  return (
    <div className="min-h-screen bg-background text-foreground py-10 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar (hidden when printing) */}
        <div className="flex items-center justify-between gap-4 pb-6 mb-8 border-b border-border no-print">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted-foreground hover:text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <CvPrintButton />
        </div>

        {/* Printable CV Sheet */}
        <article className="rounded-xl border border-border bg-card p-6 sm:p-10 space-y-8 print:border-0 print:bg-white print:text-black print:p-0">
          {/* Header */}
          <header className="border-b border-border pb-6">
            <h1 className="text-3xl font-bold tracking-tight">{profile.fullName}</h1>
            <p className="mt-1 font-mono text-xs tracking-wider text-primary print:text-neutral-700">
              {profile.roleLine}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground print:text-neutral-600">
              <span>{profile.location}</span>
              <span>•</span>
              <span>{profile.contact.phone}</span>
              <span>•</span>
              <span>{profile.contact.email}</span>
            </div>
          </header>

          {/* Summary */}
          <section className="space-y-2">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Professional Summary
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground print:text-neutral-800">
              {profile.positioningStatement}
            </p>
          </section>

          {/* Education */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Education
            </h2>
            {educationList
              .filter((e) => !e.isPlaceholder)
              .map((edu) => (
                <div key={edu.id} className="space-y-1">
                  <div className="flex flex-wrap justify-between gap-2">
                    <div className="text-sm font-semibold">{edu.degree}</div>
                    <div className="font-mono text-xs text-muted-foreground">{edu.period}</div>
                  </div>
                  <div className="text-xs text-muted-foreground">{edu.institution}</div>
                  {edu.details.map((d) => (
                    <p key={d} className="text-xs text-muted-foreground print:text-neutral-700">
                      {d}
                    </p>
                  ))}
                </div>
              ))}
          </section>

          {/* Technical Skills */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Technical Skills
            </h2>
            <div className="space-y-2">
              {skillDomains.map((domain) => (
                <div key={domain.id} className="text-xs leading-relaxed">
                  <span className="font-semibold">{domain.title}: </span>
                  <span className="text-muted-foreground print:text-neutral-800">
                    {domain.skills.map((s) => s.name).join(", ")}
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Experience */}
          <section className="space-y-4">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Professional Experience
            </h2>
            {experiences.map((exp) => (
              <div key={exp.id} className="space-y-1">
                <div className="flex flex-wrap justify-between gap-2">
                  <div className="text-sm font-semibold">
                    {exp.role} — <span className="font-normal">{exp.organization}</span>
                  </div>
                  <div className="font-mono text-xs text-muted-foreground">{exp.period}</div>
                </div>
                <ul className="list-disc pl-5 space-y-0.5 text-xs text-muted-foreground print:text-neutral-800">
                  {exp.highlights.map((h) => (
                    <li key={h}>{h}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Projects */}
          <section className="space-y-3">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Selected Projects
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {featuredProjects.map((proj) => (
                <div key={proj.id} className="text-xs space-y-0.5">
                  <div className="font-semibold">{proj.title}</div>
                  <div className="text-muted-foreground print:text-neutral-700">
                    {proj.technologies.slice(0, 4).join(" • ")}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Languages */}
          <section className="space-y-2 border-t border-border pt-4">
            <h2 className="font-mono text-xs font-bold tracking-widest uppercase text-primary print:text-neutral-900">
              Languages
            </h2>
            <div className="flex flex-wrap gap-6 text-xs text-muted-foreground print:text-neutral-800">
              {profile.contact.languages.map((lang) => (
                <span key={lang.name}>
                  <strong className="text-foreground print:text-black">{lang.name}</strong> ({lang.level})
                </span>
              ))}
            </div>
          </section>
        </article>
      </div>
    </div>
  )
}
