import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mohamed Shawky — Data Analyst, Backend Developer & Software Engineering",
  description:
    "Portfolio of Mohamed Shawky Mohamed Ibrahim. Statistics & Computer Science student at Alexandria University bridging exploratory data analytics, Node.js/Express/MongoDB backend engineering, and operational systems.",
  keywords: [
    "Mohamed Shawky",
    "Data Analyst",
    "Backend Developer",
    "Software Engineering",
    "Alexandria University",
    "Python",
    "Power BI",
    "Node.js",
    "Express.js",
    "MongoDB",
    "React",
    "Next.js",
  ],
  authors: [{ name: "Mohamed Shawky Mohamed Ibrahim" }],
  openGraph: {
    title: "Mohamed Shawky — Data × Code × Systems",
    description:
      "From Data to Decisions. From Code to Systems. Data Analytics, Backend Engineering, and Software Applications.",
    type: "website",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className="min-h-screen bg-background text-foreground font-sans antialiased">
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false} disableTransitionOnChange>
          {children}
          <Toaster position="bottom-right" />
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  )
}
