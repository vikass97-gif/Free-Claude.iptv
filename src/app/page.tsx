import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBanner from "@/components/StatsBanner";
import Features from "@/components/Features";
import CategoriesGrid from "@/components/CategoriesGrid";
import DeviceCompatibility from "@/components/DeviceCompatibility";
import Testimonials from "@/components/Testimonials";
import HowItWorks from "@/components/HowItWorks";
import PricingSection from "@/components/PricingSection";
import FreeTrialSection from "@/components/FreeTrialSection";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";
import SchemaMarkup from "@/components/SchemaMarkup";
import { PRICING_PLANS } from "@/lib/config";
import { FAQ_DATA } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="relative">
      {/* SEO JSON-LD Structured Data */}
      <SchemaMarkup type="Organization" />
      <SchemaMarkup type="Product" data={PRICING_PLANS} />
      <SchemaMarkup type="FAQPage" data={FAQ_DATA} />

      <Navbar />

      <Hero />

      <StatsBanner />

      <Features />

      <CategoriesGrid />

      <DeviceCompatibility />

      <Testimonials />

      <HowItWorks />

      <PricingSection />

      <FreeTrialSection />

      <FAQSection />

      <Footer />
    </main>
  );
}
