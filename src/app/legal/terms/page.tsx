import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Terms of Service | VelarisStream",
  description:
    "Read VelarisStream's Terms of Service covering subscription agreements, acceptable use, device compatibility, and legal obligations for our IPTV streaming service.",
};

export default function TermsPage() {
  return (
    <main className="relative pt-32 pb-24 bg-[#070709] min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
            Terms of <span className="text-gradient-gold">Service</span>
          </h1>
          <div className="text-white/40 text-sm font-medium">
            Last updated: November 17, 2026
          </div>
        </header>

        <article className="space-y-10 text-white/80 text-base leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing or using the streaming services provided by <strong>{SITE_CONFIG.name}</strong> ("the Service"), you agree to be bound by these Terms of Service and our Privacy Policy. If you do not agree to all of these terms, you are prohibited from using the Service.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              2. Subscription &amp; Billing
            </h2>
            <ul className="list-disc pl-6 space-y-2">
              <li>Subscriptions are pay-as-you-go with no long-term contracts or automatic renewal obligations unless otherwise agreed.</li>
              <li>Prices are listed in USD and may change. We will notify you of any material price changes before they take effect.</li>
              <li>Payments are processed through our authorized third-party payment partners. You are responsible for any taxes or fees charged by your payment provider.</li>
              <li>The 24-hour free trial is offered once per customer and requires no credit card.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              3. Acceptable Use
            </h2>
            <p>You agree to use the Service only for personal, non-commercial entertainment in compliance with all applicable laws. You must not:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Redistribute, rebroadcast, or publicly display content from the Service.</li>
              <li>Attempt to reverse-engineer, circumvent, or interfere with our security, DRM, or access controls.</li>
              <li>Share login credentials, M3U links, or Xtream Codes with third parties.</li>
              <li>Use the Service for any illegal, harmful, or infringing activity.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              4. Service Availability &amp; Support
            </h2>
            <p>
              We strive to provide 99.9% server uptime, but we do not guarantee uninterrupted service. We may perform maintenance with reasonable notice. Customer support is available via WhatsApp and email during our published support hours.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              5. Limitation of Liability
            </h2>
            <p>
              To the maximum extent permitted by law, {SITE_CONFIG.name} shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Service. Our total liability shall not exceed the amount you paid us in the preceding twelve months.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              6. Governing Law
            </h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the United States, without regard to conflict-of-law principles. Any dispute resolution shall take place in the courts of competent jurisdiction in the United States.
            </p>
          </section>
        </article>
      </div>
      <Footer />
    </main>
  );
}