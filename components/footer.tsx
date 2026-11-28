import Link from "next/link"
import { profile } from "@/lib/data/profile"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/50 py-8 no-print">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs text-muted-foreground">
            <span className="text-foreground font-semibold">{profile.fullName}</span>
            <span>•</span>
            <span>{profile.location}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6 font-mono text-xs">
            <Link href="/cv" className="text-muted-foreground hover:text-primary transition-colors">
              CV
            </Link>
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target={s.href.startsWith("http") ? "_blank" : undefined}
                rel={s.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
