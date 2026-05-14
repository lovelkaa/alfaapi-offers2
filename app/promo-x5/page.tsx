// app/promo-x5/page.tsx
import { HeroSection } from "./sections/hero-section"
import { StatsSection } from "./sections/stats-section"
import { ChannelsSection } from "./sections/channels-section"
import { ProductsSection } from "./sections/products-section"
import { BenefitsSection } from "./sections/benefits-section"
import { CTASection } from "./sections/cta-section"

export default function PromoX5Page() {
  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Если у тебя есть компонент с плавающими логотипами, можешь раскомментировать строку ниже */}
      {/* <FloatingLogos /> */}

      <HeroSection />
      <StatsSection />
      <ChannelsSection />
      <ProductsSection />
      <CTASection />
    </main>
  )
}