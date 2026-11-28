"use client"

import { useState } from "react"
import { ArrowRight, BarChart3, Info, TrendingUp } from "lucide-react"
import { Reveal } from "@/components/motion/reveal"
import { cn } from "@/lib/utils"

const workflowStages = [
  {
    step: "01",
    name: "DATA",
    tools: ["SQL", "CSV / Excel", "Operational Logs"],
    description:
      "Ingesting structured tables, transaction logs, clinical datasets, or industrial production sheets.",
  },
  {
    step: "02",
    name: "CLEANING",
    tools: ["Python", "Pandas", "NumPy"],
    description:
      "Handling missing values, normalizing types, deduplicating records, and validating schema consistency.",
  },
  {
    step: "03",
    name: "EXPLORATION",
    tools: ["Jupyter Notebook", "Matplotlib", "Seaborn"],
    description:
      "Profiling distributions, correlations, seasonality, and outlier patterns through exploratory data analysis.",
  },
  {
    step: "04",
    name: "ANALYSIS",
    tools: ["Scikit-learn", "Statistical Analysis", "Regression"],
    description:
      "Applying statistical testing, regression modeling, and predictive classification aligned with the problem.",
  },
  {
    step: "05",
    name: "VISUALIZATION",
    tools: ["Power BI", "DAX / KPI Views", "Python Plots"],
    description:
      "Designing clear charts and interactive dashboards that surface comparisons and trends without visual clutter.",
  },
  {
    step: "06",
    name: "INSIGHTS",
    tools: ["Data Storytelling", "Decision Support"],
    description:
      "Translating analytical findings into concrete operational or business recommendations.",
  },
]

const conceptualForecastSeries = [
  { period: "M1", observed: 42, baseline: 40 },
  { period: "M2", observed: 48, baseline: 45 },
  { period: "M3", observed: 45, baseline: 49 },
  { period: "M4", observed: 56, baseline: 54 },
  { period: "M5", observed: 61, baseline: 59 },
  { period: "M6", observed: 67, baseline: 64 },
  { period: "M7 (Proj)", observed: null, baseline: 69 },
  { period: "M8 (Proj)", observed: null, baseline: 74 },
]

const conceptualDowntimeSeries = [
  { category: "Stage A", frequency: 14 },
  { category: "Stage B", frequency: 9 },
  { category: "Stage C", frequency: 21 },
  { category: "Stage D", frequency: 6 },
  { category: "Stage E", frequency: 11 },
]

export function DataShowcase() {
  const [activeStage, setActiveStage] = useState(0)
  const [chartTab, setChartTab] = useState<"forecast" | "operations">("forecast")
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const stage = workflowStages[activeStage]

  // SVG coordinate helpers for Forecast chart
  const width = 720
  const height = 250
  const padL = 44
  const padR = 24
  const padT = 20
  const padB = 34
  const plotW = width - padL - padR
  const plotH = height - padT - padB

  const maxYForecast = 80
  const xForIdx = (i: number, total: number) =>
    padL + (i / Math.max(total - 1, 1)) * plotW
  const yForVal = (val: number, maxVal: number) =>
    padT + plotH - (val / maxVal) * plotH

  const observedPoints = conceptualForecastSeries
    .map((d, i) => (d.observed !== null ? `${xForIdx(i, conceptualForecastSeries.length)},${yForVal(d.observed, maxYForecast)}` : null))
    .filter(Boolean)
    .join(" ")

  const baselinePoints = conceptualForecastSeries
    .map((d, i) => `${xForIdx(i, conceptualForecastSeries.length)},${yForVal(d.baseline, maxYForecast)}`)
    .join(" ")

  return (
    <section id="data" className="py-20 sm:py-28 border-b border-border bg-muted/25">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-3xl mb-12">
            <div className="font-mono text-xs tracking-[0.2em] uppercase text-primary">
              04 // DATA ANALYTICS &amp; ML WORKFLOW
            </div>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              From Raw Records to Interpretable Signals
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              Every analytical project follows a repeatable statistical pipeline—combining Python, SQL,
              Scikit-learn, and Power BI to turn messy operational or clinical datasets into clear decisions.
            </p>
          </div>
        </Reveal>

        {/* Interactive 6-Stage Pipeline */}
        <Reveal delayMs={60}>
          <div className="rounded-xl border border-border bg-card p-5 sm:p-7 mb-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5 mb-6">
              {workflowStages.map((item, idx) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={cn(
                    "group relative rounded-lg border p-3.5 text-left transition-all",
                    activeStage === idx
                      ? "border-primary bg-primary/10"
                      : "border-border bg-background/60 hover:border-foreground/40"
                  )}
                >
                  <div className="flex items-center justify-between font-mono text-[10px] text-muted-foreground mb-1">
                    <span className={activeStage === idx ? "text-primary font-semibold" : ""}>
                      {item.step}
                    </span>
                    {idx < workflowStages.length - 1 && (
                      <ArrowRight className="hidden lg:block h-3 w-3 text-border" />
                    )}
                  </div>
                  <div className="font-mono text-xs font-bold tracking-wider text-foreground">
                    {item.name}
                  </div>
                </button>
              ))}
            </div>

            <div className="grid gap-6 lg:grid-cols-12 items-center border-t border-border pt-6">
              <div className="lg:col-span-8 space-y-2">
                <div className="font-mono text-xs text-primary">
                  STAGE {stage.step} // {stage.name}
                </div>
                <p className="text-base text-foreground leading-relaxed">{stage.description}</p>
              </div>
              <div className="lg:col-span-4 flex flex-wrap gap-2 lg:justify-end">
                {stage.tools.map((tool) => (
                  <span
                    key={tool}
                    className="rounded border border-border bg-background px-3 py-1.5 font-mono text-xs text-foreground"
                  >
                    {tool}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Conceptual Interactive Visualizations */}
        <Reveal delayMs={120}>
          <div className="rounded-xl border border-border bg-card p-5 sm:p-7">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5 mb-6">
              <div>
                <div className="inline-flex items-center gap-1.5 font-mono text-[11px] text-primary mb-1">
                  <Info className="h-3.5 w-3.5" />
                  CONCEPTUAL WORKFLOW VISUALIZATION (ILLUSTRATIVE PATTERN)
                </div>
                <h3 className="text-lg font-semibold text-foreground">
                  {chartTab === "forecast"
                    ? "Regression & Trend Projection Pattern"
                    : "Operational Category Frequency Pattern"}
                </h3>
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setChartTab("forecast")
                    setHoveredIdx(null)
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs transition-colors",
                    chartTab === "forecast"
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <TrendingUp className="h-3.5 w-3.5" />
                  Forecasting
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setChartTab("operations")
                    setHoveredIdx(null)
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded border px-3 py-1.5 font-mono text-xs transition-colors",
                    chartTab === "operations"
                      ? "border-primary bg-primary text-primary-foreground font-semibold"
                      : "border-border bg-background text-muted-foreground hover:text-foreground"
                  )}
                >
                  <BarChart3 className="h-3.5 w-3.5" />
                  Operations BI
                </button>
              </div>
            </div>

            {chartTab === "forecast" ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
                  <div className="flex items-center gap-4">
                    <span className="inline-flex items-center gap-1.5 text-foreground">
                      <span className="h-2.5 w-2.5 rounded-full bg-primary" />
                      Illustrative Observed
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-muted-foreground">
                      <span className="h-0.5 w-4 bg-signal inline-block" />
                      Illustrative Trend Fit
                    </span>
                  </div>
                  {hoveredIdx !== null && conceptualForecastSeries[hoveredIdx] && (
                    <span className="text-primary">
                      {conceptualForecastSeries[hoveredIdx].period}: Observed{" "}
                      {conceptualForecastSeries[hoveredIdx].observed ?? "—"} | Trend{" "}
                      {conceptualForecastSeries[hoveredIdx].baseline}
                    </span>
                  )}
                </div>

                <div className="w-full overflow-x-auto">
                  <svg
                    viewBox={`0 0 ${width} ${height}`}
                    className="w-full min-w-[520px] h-64"
                    role="img"
                    aria-label="Conceptual regression and trend projection chart"
                  >
                    {[20, 40, 60, 80].map((tick) => {
                      const y = yForVal(tick, maxYForecast)
                      return (
                        <g key={tick}>
                          <line
                            x1={padL}
                            y1={y}
                            x2={width - padR}
                            y2={y}
                            stroke="var(--border)"
                            strokeDasharray="4 4"
                          />
                          <text
                            x={padL - 10}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-muted-foreground font-mono text-[11px]"
                          >
                            {tick}
                          </text>
                        </g>
                      )
                    })}

                    <polyline
                      fill="none"
                      stroke="var(--signal)"
                      strokeWidth="2.5"
                      strokeDasharray="6 4"
                      points={baselinePoints}
                    />
                    <polyline
                      fill="none"
                      stroke="var(--primary)"
                      strokeWidth="3"
                      points={observedPoints}
                    />

                    {conceptualForecastSeries.map((d, i) => {
                      const cx = xForIdx(i, conceptualForecastSeries.length)
                      const yTrend = yForVal(d.baseline, maxYForecast)
                      const yObs = d.observed !== null ? yForVal(d.observed, maxYForecast) : null
                      return (
                        <g
                          key={d.period}
                          onMouseEnter={() => setHoveredIdx(i)}
                          onMouseLeave={() => setHoveredIdx(null)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={cx - 24}
                            y={padT}
                            width={48}
                            height={plotH}
                            fill="transparent"
                          />
                          <circle
                            cx={cx}
                            cy={yTrend}
                            r={hoveredIdx === i ? 5.5 : 3.5}
                            fill="var(--signal)"
                          />
                          {yObs !== null && (
                            <circle
                              cx={cx}
                              cy={yObs}
                              r={hoveredIdx === i ? 6 : 4}
                              fill="var(--primary)"
                            />
                          )}
                          <text
                            x={cx}
                            y={height - 10}
                            textAnchor="middle"
                            className="fill-muted-foreground font-mono text-[11px]"
                          >
                            {d.period}
                          </text>
                        </g>
                      )
                    })}
                  </svg>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="grid gap-3 sm:grid-cols-5">
                  {conceptualDowntimeSeries.map((item, i) => {
                    const pct = Math.round((item.frequency / 25) * 100)
                    return (
                      <div
                        key={item.category}
                        onMouseEnter={() => setHoveredIdx(i)}
                        onMouseLeave={() => setHoveredIdx(null)}
                        className={cn(
                          "rounded-lg border p-4 transition-colors",
                          hoveredIdx === i ? "border-primary bg-primary/5" : "border-border bg-background/60"
                        )}
                      >
                        <div className="font-mono text-xs text-muted-foreground mb-3">
                          {item.category}
                        </div>
                        <div className="h-32 flex items-end">
                          <div
                            style={{ height: `${pct}%` }}
                            className="w-full rounded-t bg-primary/85 transition-all duration-300"
                          />
                        </div>
                        <div className="mt-3 font-mono text-sm font-bold text-foreground">
                          {item.frequency} <span className="text-[11px] font-normal text-muted-foreground">events</span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )}

            <p className="mt-4 font-mono text-[11px] text-muted-foreground">
              Note: Charts above illustrate analytical workflow mechanics (regression trend fitting &amp;
              categorical frequency grouping) rather than specific production metrics.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
