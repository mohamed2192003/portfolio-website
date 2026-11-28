"use client"

import { useState } from "react"
import Image from "next/image"
import { Sparkles, Video, Wand2 } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { creativeLabSlots } from "@/lib/data/creative-lab"
import { cn } from "@/lib/utils"

export function CreativeLab() {
  const [selectedSlotId, setSelectedSlotId] = useState(creativeLabSlots[0].id)
  const activeSlot =
    creativeLabSlots.find((slot) => slot.id === selectedSlotId) ?? creativeLabSlots[0]

  return (
    <section id="creative-lab" className="py-20 sm:py-28 border-b border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-3xl">
              <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
                07 // AI &amp; CREATIVE LAB
              </div>
              <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
                Experimental Visual &amp; AI Production Studio
              </h2>
              <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
                Alongside data analytics and backend engineering, I explore AI-assisted visual
                storytelling—product staging, furniture &amp; interior concepts, and cinematic AI video
                workflows. Slots below are structured for my verified creative assets.
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded border border-border bg-card px-3.5 py-2 font-mono text-xs text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" />
              <span>Editable Studio Showcase</span>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          {/* Slot Selector */}
          <div className="lg:col-span-4 space-y-3">
            {creativeLabSlots.map((slot) => {
              const isSelected = slot.id === activeSlot.id
              return (
                <button
                  key={slot.id}
                  type="button"
                  onClick={() => setSelectedSlotId(slot.id)}
                  className={cn(
                    "w-full rounded-xl border p-4 text-left transition-all",
                    isSelected
                      ? "border-primary bg-primary/10"
                      : "border-border bg-card hover:border-foreground/40"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] mb-1.5">
                    <span className={isSelected ? "text-primary font-semibold" : "text-muted-foreground"}>
                      {slot.index}
                    </span>
                    <span className="text-muted-foreground">{slot.medium}</span>
                  </div>
                  <div className="text-base font-semibold text-foreground">{slot.title}</div>
                </button>
              )
            })}
          </div>

          {/* Active Studio Frame */}
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-border bg-card overflow-hidden">
              {/* Visual Frame */}
              <div className="relative h-60 sm:h-72 w-full bg-dot-matrix border-b border-border flex items-center justify-center overflow-hidden">
                {activeSlot.previewImage ? (
                  <Image
                    src={activeSlot.previewImage}
                    alt={activeSlot.title}
                    fill
                    className="object-cover opacity-80"
                  />
                ) : (
                  <div className="text-center px-6 space-y-2">
                    {activeSlot.medium === "AI Video Workflow" ? (
                      <Video className="h-8 w-8 text-primary mx-auto" />
                    ) : (
                      <Wand2 className="h-8 w-8 text-primary mx-auto" />
                    )}
                    <div className="font-mono text-xs text-foreground">
                      {activeSlot.index} — {activeSlot.medium}
                    </div>
                    <p className="font-mono text-[11px] text-muted-foreground max-w-md">
                      {activeSlot.finalResult}
                    </p>
                  </div>
                )}

                <div className="absolute top-4 left-4 rounded border border-border bg-background/90 backdrop-blur px-2.5 py-1 font-mono text-[10px] text-primary">
                  {activeSlot.status}
                </div>
              </div>

              {/* Structured Studio Brief */}
              <div className="p-6 sm:p-7 space-y-6">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-primary mb-1">
                      Concept
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activeSlot.concept}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-primary mb-1">
                      Creative Direction
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activeSlot.creativeDirection}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-primary mb-1">
                      Production Workflow
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {activeSlot.productionWorkflow}
                    </p>
                  </div>
                  <div>
                    <div className="font-mono text-[10px] tracking-widest uppercase text-primary mb-1">
                      Prompt Development
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed font-mono text-xs">
                      {activeSlot.promptDevelopment}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-border flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-1.5">
                    {activeSlot.toolsUsed.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-border bg-background px-2.5 py-1 font-mono text-[11px] text-foreground"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
