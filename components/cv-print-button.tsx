"use client"

import { Printer } from "lucide-react"

export function CvPrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground hover:opacity-90 transition-opacity"
    >
      <Printer className="h-3.5 w-3.5" />
      Save / Print as PDF
    </button>
  )
}
