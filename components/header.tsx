"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { useTheme } from "next-themes"
import { FileText, Menu, Moon, Sun, X } from "lucide-react"
import { cn } from "@/lib/utils"

const navItems = [
  { label: "HOME", href: "#home", id: "home" },
  { label: "WORK", href: "#work", id: "work" },
  { label: "ABOUT", href: "#about", id: "about" },
  { label: "SKILLS", href: "#skills", id: "skills" },
  { label: "EXPERIENCE", href: "#experience", id: "experience" },
  { label: "CONTACT", href: "#contact", id: "contact" },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeId, setActiveId] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [mounted, setMounted] = useState(false)
  const { resolvedTheme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)

    const onScroll = () => {
      setScrolled(window.scrollY > 24)
    }
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })

    const sectionIds = navItems.map((item) => item.id)
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 }
    )

    for (const id of sectionIds) {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    }

    return () => {
      window.removeEventListener("scroll", onScroll)
      observer.disconnect()
    }
  }, [])

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300 no-print",
        scrolled
          ? "border-b border-border/80 bg-background/88 backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      )}
    >
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Primary Navigation">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-sm"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded border border-border bg-card font-mono text-xs font-bold tracking-wider text-primary transition-colors group-hover:border-primary">
              MS
            </span>
            <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.2em] text-muted-foreground uppercase">
              Data × Code × Systems
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 lg:gap-2">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={cn(
                    "px-3 py-1.5 rounded font-mono text-xs tracking-widest transition-colors",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
          </div>

          {/* Utility Actions */}
          <div className="flex items-center gap-2">
            <Link
              href="/cv"
              className="hidden sm:inline-flex items-center gap-1.5 rounded border border-border bg-card px-3 py-1.5 font-mono text-xs text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              <FileText className="h-3.5 w-3.5" />
              CV
            </Link>

            <button
              type="button"
              onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
              className="inline-flex h-8 w-8 items-center justify-center rounded border border-border bg-card text-muted-foreground transition-colors hover:border-primary hover:text-foreground"
              aria-label="Toggle color theme"
            >
              {mounted && resolvedTheme === "light" ? (
                <Moon className="h-4 w-4" />
              ) : (
                <Sun className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              className="md:hidden inline-flex h-8 w-8 items-center justify-center rounded border border-border bg-card text-foreground"
              onClick={() => setIsOpen((prev) => !prev)}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeId === item.id
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "block px-3 py-2.5 rounded font-mono text-xs tracking-widest transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  {item.label}
                </a>
              )
            })}
            <Link
              href="/cv"
              onClick={() => setIsOpen(false)}
              className="flex items-center gap-2 px-3 py-2.5 rounded font-mono text-xs tracking-widest text-foreground hover:bg-muted"
            >
              <FileText className="h-3.5 w-3.5 text-primary" />
              VIEW / DOWNLOAD CV
            </Link>
          </div>
        )}
      </nav>
    </header>
  )
}
