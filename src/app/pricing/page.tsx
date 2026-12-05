import Navbar from "@/components/Navbar";
import PricingSection from "@/components/PricingSection";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";

export const metadata = {
  title: "Subscription Plans | VelarisStream",
  description: "Explore VelarisStream subscription packages. Flexible monthly, quarterly, and annual plans with 20,000+ live channels and 100K+ VOD movies.",
};

export default function PricingPage() {
  return (
    <main className="relative pt-12">
      <Navbar />
      <div className="pt-16">
        <PricingSection />
      </div>
      <FAQSection />
      <Footer />
    </main>
  );
}
