import { HeroSection } from "@/components/alfa-form-sections/HeroSection";
import { HowToGetSection } from "@/components/alfa-form-sections/HowToGetSection";
import { ApplicationFormSection } from "@/components/alfa-form-sections/ApplicationFormSection";
// Если тебе на этой странице нужны категории и футер из Проекта 2, раскомментируй строки ниже:
// import { CategoriesSection } from "@/components/alfa-form-sections/CategoriesSection";
// import { Footer } from "@/components/alfa-form-sections/Footer";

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