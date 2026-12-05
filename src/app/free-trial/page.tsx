import Navbar from "@/components/Navbar";
import FreeTrialSection from "@/components/FreeTrialSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Request 24-Hour Free Trial | VelarisStream",
  description: "Test drive VelarisStream's 20,000+ channels and 100K+ VOD movies for 24 hours absolutely free. Instant WhatsApp delivery.",
};

export default function FreeTrialPage() {
  return (
    <main className="relative pt-12">
      <Navbar />
      <div className="pt-16">
        <FreeTrialSection />
      </div>
      <Footer />
    </main>
  );
}
