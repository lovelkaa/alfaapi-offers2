import { HeroSection } from "../promo-sections/hero-section"
import { ChannelsSection } from "../promo-sections/channels-section"
import { ProductsSection } from "../promo-sections/products-section"
import { StatsSection } from "../promo-sections/stats-section"
import { CTASection } from "../promo-sections/cta-section"

export default function VkusnoTochkaPromo() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <StatsSection />
      <ChannelsSection />
      <ProductsSection />
      <CTASection />
    </main>
  )
}