import { HeroSection } from "@/components/sections/hero-section"
import { ChannelsSection } from "@/components/sections/channels-section"
import { ProductsSection } from "@/components/sections/products-section"
import { BenefitsSection } from "@/components/sections/benefits-section"
import { StatsSection } from "@/components/sections/stats-section"
import { CTASection } from "@/components/sections/cta-section"
import { FloatingLogos } from "@/components/floating-logos" // <-- Импортируем наши логотипы

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Добавляем партиклы сюда */}
      <FloatingLogos />

      <HeroSection />
      <StatsSection />
      <ChannelsSection />
      <ProductsSection />
      <CTASection />
    </main>
  )
}