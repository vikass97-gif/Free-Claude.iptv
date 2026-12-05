import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Refund Policy | VelarisStream",
  description:
    "Read VelarisStream's refund policy to understand refund eligibility, processing timelines, and how to request a refund for your IPTV subscription.",
};

export default function RefundPage() {
  return (
    <main className="relative pt-32 pb-24 bg-[#070709] min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
            Refund <span className="text-gradient-gold">Policy</span>
          </h1>
          <div className="text-white/40 text-sm font-medium">
            Last updated: November 17, 2026
          </div>
        </header>

        <article className="space-y-10 text-white/80 text-base leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              1. Overview
            </h2>
            <p>
              At <strong>{SITE_CONFIG.name}</strong>, we are committed to delivering a premium streaming experience. This Refund Policy outlines the circumstances under which refunds are granted and how to request one.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              2. Eligible Circumstances
            </h2>
            <p>
              Refunds may be considered on a case-by-case basis under the following conditions:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Service outage or persistent technical issues that our support team is unable to resolve within 48 hours.</li>
              <li>Accidental duplicate purchase or billing error on our side.</li>
              <li>Subscription purchased by a minor without parental consent.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              3. Non-Eligible Circumstances
            </h2>
            <p>
              We generally do not grant refunds for: general dissatisfaction with channel selection, changing your mind after purchase, failure to follow setup instructions, or issues caused by your own internet connection or device configuration.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              4. How to Request a Refund
            </h2>
            <p>
              To request a refund, contact our support team via WhatsApp or email at <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#d9a441] hover:underline">{SITE_CONFIG.contact.email}</a> with your order reference, a description of the issue, and any relevant screenshots or diagnostic information. Our team will review your request and respond within 2 business days.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              5. Refund Processing
            </h2>
            <p>
              Approved refunds are typically processed back to the original payment method within 5–10 business days, depending on the payment provider. Once processed, you will receive a confirmation message via WhatsApp or email.
            </p>
          </section>
        </article>
      </div>
      <Footer />
    </main>
  );
}