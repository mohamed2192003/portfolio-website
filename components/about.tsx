import Image from "next/image"
import { Reveal } from "@/components/motion/reveal"
import { profile } from "@/lib/data/profile"

export function About() {
  return (
    <section id="about" className="py-20 sm:py-28 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left Column: Index, Portrait & Metadata */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                02 // ABOUT
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground leading-[1.12]">
                {profile.about.lead}
              </h2>
            </Reveal>

            <Reveal delayMs={70}>
              <div className="relative overflow-hidden rounded-xl border border-border bg-card">
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src="/AI.jpg"
                    alt={profile.fullName}
                    fill
                    sizes="(max-width: 1024px) 100vw, 420px"
                    className="object-cover object-top"
                    priority
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-transparent"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-border/80 bg-card/90 px-4 py-3 font-mono text-[11px]">
                  <span className="text-foreground font-semibold">{profile.name.toUpperCase()}</span>
                  <span className="text-primary">{profile.location.toUpperCase()}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={120}>
              <div className="rounded-lg border border-border bg-card p-5 space-y-3 font-mono text-xs">
                <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                  <span className="text-muted-foreground">CURRENT ROLE</span>
                  <span className="text-foreground text-right">Full Stack Engineer, Samy Modern</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                  <span className="text-muted-foreground">EDUCATION</span>
                  <span className="text-foreground text-right">B.Sc. Statistics &amp; CS, Alexandria University</span>
                </div>
                <div className="flex justify-between gap-4 border-b border-border/70 pb-2.5">
                  <span className="text-muted-foreground">BASE</span>
                  <span className="text-foreground text-right">{profile.location}</span>
                </div>
                <div className="flex justify-between gap-4">
                  <span className="text-muted-foreground">LANGUAGES</span>
                  <span className="text-foreground text-right">Arabic (Native) • English</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Story & 4 Pillars */}
          <div className="lg:col-span-7 space-y-8 lg:pt-8">
            <Reveal delayMs={80}>
              <div className="space-y-4 text-base sm:text-[17px] leading-relaxed text-muted-foreground">
                {profile.about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </Reveal>

            <div className="grid gap-4 sm:grid-cols-2">
              {profile.about.pillars.map((pillar, idx) => (
                <Reveal key={pillar.code} delayMs={120 + idx * 60}>
                  <div className="h-full rounded-lg border border-border bg-card/70 p-5 transition-colors hover:border-primary/60">
                    <div className="font-mono text-xs text-primary mb-2">{pillar.code}</div>
                    <h3 className="text-base font-semibold text-foreground mb-1.5">{pillar.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pillar.detail}</p>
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
