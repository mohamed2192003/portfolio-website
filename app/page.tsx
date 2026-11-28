import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Skills } from "@/components/skills"
import { Projects } from "@/components/projects"
import { DataShowcase } from "@/components/data-showcase"
import { EngineeringShowcase } from "@/components/engineering-showcase"
import { EnterpriseSystems } from "@/components/enterprise-systems"
import { CreativeLab } from "@/components/creative-lab"
import { Experience } from "@/components/experience"
import { Contact } from "@/components/contact"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <DataShowcase />
        <EngineeringShowcase />
        <EnterpriseSystems />
        <CreativeLab />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
