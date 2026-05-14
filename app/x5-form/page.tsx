import { HeroSection } from "../promo-x5/x5-form-sections/HeroSection"
import { CategoriesSection } from "../promo-x5/x5-form-sections/CategoriesSection"
import { DeliveryAddressSection } from "../promo-x5/x5-form-sections/DeliveryAddressSection"
import { SmsVerificationSection } from "../promo-x5/x5-form-sections/SmsVerificationSection"
import { SuccessSection } from "../promo-x5/x5-form-sections/SuccessSection"
import { HowToGetSection } from "../promo-x5/x5-form-sections/HowToGetSection"
import { Footer } from "../promo-x5/x5-form-sections/Footer"
import { ApplicationFormSection } from "../promo-x5/x5-form-sections/ApplicationFormSection"

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-black">
      <HeroSection />
      <HowToGetSection />
      <ApplicationFormSection />

      {/* Если нужны категории и футер: */}
      {/* <CategoriesSection /> */}
      {/* <Footer /> */}
    </main>
  );
}