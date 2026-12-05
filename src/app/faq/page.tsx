import Navbar from "@/components/Navbar";
import FAQSection from "@/components/FAQSection";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Help Center & FAQ | VelarisStream",
  description: "Find answers to frequently asked questions regarding setup, subscriptions, buffering troubleshooting, and streaming speed recommendations.",
};

export default function FAQPage() {
  return (
    <main className="relative pt-12">
      <Navbar />
      <div className="pt-16">
        <FAQSection />
      </div>
      <Footer />
    </main>
  );
}
