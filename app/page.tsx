"use client"

import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero-section"
import { StatsSection } from "@/components/sections/stats-section"
import { ResourcesSection } from "@/components/sections/resources-section"
import { GeopoliticsSection } from "@/components/sections/geopolitics-section"
import { SecuritySection } from "@/components/sections/security-section"
import { GreenEnergySection } from "@/components/sections/green-energy-section"
import { ConclusionSection } from "@/components/sections/conclusion-section"
import { Footer } from "@/components/footer"

export default function EnergetikPrezentatsiya() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <StatsSection />
      <ResourcesSection />
      <GeopoliticsSection />
      <SecuritySection />
      <GreenEnergySection />
      <ConclusionSection />
      <Footer />
    </main>
  )
}
