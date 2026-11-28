"use client"

import { useState, type FormEvent } from "react"
import Link from "next/link"
import { ArrowUpRight, Check, Copy, FileDown, Mail, MapPin, Phone, Send } from "lucide-react"
import { toast } from "sonner"
import { Reveal } from "@/components/motion/reveal"
import { profile } from "@/lib/data/profile"

export function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.contact.email)
      setCopied(true)
      toast.success("Email copied to clipboard")
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast.error("Could not copy email")
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast.error("Please fill in your name, email, and message.")
      return
    }

    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    )
    const mailBody = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    )
    window.location.href = `mailto:${profile.contact.email}?subject=${mailSubject}&body=${mailBody}`
    toast.success("Opening your email client with the message pre-filled.")
  }

  return (
    <section id="contact" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 items-start">
          {/* Left Column: Closing Brand Statement & Direct Channels */}
          <div className="lg:col-span-5 space-y-8">
            <Reveal>
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                09 // CONTACT &amp; AVAILABILITY
              </div>
              <h2 className="mt-3 text-3xl sm:text-5xl font-bold tracking-tight text-foreground leading-[1.08]">
                {profile.contact.headline}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
                {profile.contact.subheadline}
              </p>
            </Reveal>

            <Reveal delayMs={80}>
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-3 rounded-lg border border-border bg-card p-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 text-primary shrink-0" />
                    <a
                      href={`mailto:${profile.contact.email}`}
                      className="text-sm font-medium text-foreground hover:text-primary truncate"
                    >
                      {profile.contact.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-muted-foreground hover:text-foreground shrink-0"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check className="h-3 w-3 text-primary" /> : <Copy className="h-3 w-3" />}
                    {copied ? "Copied" : "Copy"}
                  </button>
                </div>

                <a
                  href={`tel:${profile.contact.phone.replace(/\s+/g, "")}`}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm font-medium text-foreground hover:border-primary/60 transition-colors"
                >
                  <Phone className="h-4 w-4 text-primary shrink-0" />
                  <span>{profile.contact.phone}</span>
                </a>

                <div className="flex items-center gap-3 rounded-lg border border-border bg-card p-4 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4 text-primary shrink-0" />
                  <span>{profile.location} • {profile.contact.availability}</span>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={140}>
              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href="/cv"
                  className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  <FileDown className="h-4 w-4" />
                  View / Download CV
                </Link>
                {profile.socials
                  .filter((s) => s.label !== "Email")
                  .map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded border border-border bg-card px-4 py-2.5 font-mono text-xs text-foreground hover:border-primary hover:text-primary transition-colors"
                    >
                      {s.label}
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
              </div>
            </Reveal>
          </div>

          {/* Right Column: Frictionless Message Form */}
          <div className="lg:col-span-7">
            <Reveal delayMs={100}>
              <form
                onSubmit={handleSubmit}
                className="rounded-xl border border-border bg-card p-6 sm:p-8 space-y-5"
              >
                <div className="border-b border-border pb-4">
                  <div className="font-mono text-xs text-primary">DIRECT MESSAGE</div>
                  <p className="text-xs text-muted-foreground mt-1">
                    Compose an inquiry below—submitting opens your default mail client pre-addressed
                    to {profile.contact.email}.
                  </p>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label htmlFor="contact-name" className="font-mono text-xs text-foreground">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="contact-email" className="font-mono text-xs text-foreground">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-subject" className="font-mono text-xs text-foreground">
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Data Analytics / Backend Role / Project Collaboration"
                    className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="contact-message" className="font-mono text-xs text-foreground">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share a brief overview of the role, project, or question..."
                    className="w-full rounded border border-input bg-background px-3.5 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none resize-y"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform hover:-translate-y-0.5"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
