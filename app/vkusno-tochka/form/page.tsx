import { HeroSection } from "../form-sections/HeroSection";
import { HowToGetSection } from "../form-sections/HowToGetSection";
import { ApplicationFormSection } from "../form-sections/ApplicationFormSection";

export default function ApplyPage() {
  return (
    <main className="min-h-screen bg-white">
      <HeroSection />
      <HowToGetSection />
      <ApplicationFormSection />
    </main>
  );
}