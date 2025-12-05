import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { AboutSection } from "@/components/about-section"
import { RoadmapSection } from "@/components/roadmap-section"
import { TeamSection } from "@/components/team-section"
import { UtilitySection } from "@/components/utility-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-[#0b0d10]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <RoadmapSection />
      <TeamSection />
      <UtilitySection />
      <Footer />
    </main>
  )
}
