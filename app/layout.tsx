import type { Metadata } from "next"
import { Analytics } from "@vercel/analytics/next"
import { ThemeProvider } from "@/components/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import "./globals.css"

export const metadata: Metadata = {
  title: "Mohamed Shawky — Full-Stack Developer | Data-Driven Business Systems",
  description:
    "Mohamed Shawky is a full-stack developer with a data analyst's eye. He builds web systems with Next.js, NestJS, PostgreSQL, and Prisma that turn a company's data into screens people can decide from.",
  keywords: [
    "Mohamed Shawky",
    "Full-Stack Developer",
    "Next.js",
    "NestJS",
    "PostgreSQL",
    "Prisma",
    "TypeScript",
    "Data Analytics",
    "Admin Dashboards",
    "E-Commerce",
    "Alexandria",
  ],
  authors: [{ name: "Mohamed Shawky Mohamed Ibrahim" }],
  openGraph: {
    title: "Mohamed Shawky — I build systems that make data usable",
    description:
      "Full-stack developer with a data analyst's eye. Next.js, NestJS, PostgreSQL, Prisma, and data analytics.",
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
