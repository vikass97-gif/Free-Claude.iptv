import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_CONFIG } from "@/lib/config";

export const metadata = {
  title: "Privacy Policy | VelarisStream",
  description:
    "Read VelarisStream's privacy policy. Learn how we collect, use, and protect your personal information when you subscribe to our IPTV streaming service.",
};

export default function PrivacyPage() {
  return (
    <main className="relative pt-32 pb-24 bg-[#070709] min-h-screen">
      <Navbar />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-12">
          <h1 className="text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-4">
            Privacy <span className="text-gradient-gold">Policy</span>
          </h1>
          <div className="text-white/40 text-sm font-medium">
            Last updated: November 17, 2026
          </div>
        </header>

        <article className="space-y-10 text-white/80 text-base leading-relaxed">
          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              1. Introduction
            </h2>
            <p>
              At <strong>{SITE_CONFIG.name}</strong> ("we", "us", "our"), your privacy is a top priority. This Privacy Policy describes how we collect, use, disclose, and protect your information when you interact with our streaming service, website, and support channels (including WhatsApp). By using our services, you agree to the collection and use of information in accordance with this policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              2. Information We Collect
            </h2>
            <p>We collect information that you provide directly to us, as well as information collected automatically:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>
                <strong>Personal Information:</strong> Name, phone number, email address, and device identifiers you share when requesting a free trial or subscription via WhatsApp or our contact form.
              </li>
              <li>
                <strong>Account &amp; Billing Data:</strong> Subscription plan selection, payment method details (processed by our third-party payment partners), and order history.
              </li>
              <li>
                <strong>Device &amp; Connection Data:</strong> Device model, operating system, MAC address, IP address, and streaming quality settings used to optimize your experience and diagnose issues.
              </li>
              <li>
                <strong>Usage Data:</strong> Channels watched, VOD titles played, playback interruptions, and support chat logs, used to improve service reliability and content recommendations.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              3. How We Use Your Information
            </h2>
            <p>We use the collected information for the following purposes:</p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>To activate, provision, and maintain your streaming subscription and credentials.</li>
              <li>To deliver customer support, respond to inquiries, and provide setup assistance.</li>
              <li>To personalize your streaming experience and recommend content.</li>
              <li>To monitor service performance, prevent abuse, and ensure 99.9% uptime.</li>
              <li>To comply with legal obligations and enforce our Terms of Service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              4. Data Sharing &amp; Disclosure
            </h2>
            <p>
              We do not sell your personal data. We may share information with:
            </p>
            <ul className="list-disc pl-6 space-y-2 mt-4">
              <li>Trusted service providers (payment processors, hosting partners, messaging gateways) who perform services on our behalf under strict confidentiality obligations.</li>
              <li>Law enforcement or regulatory bodies when required by law or to protect the safety and integrity of our service.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              5. Data Retention &amp; Security
            </h2>
            <p>
              We retain your personal information only for as long as necessary to fulfill the purposes outlined in this policy, or as required by law. We implement industry-standard security measures — including encryption in transit and access controls — to protect your data from unauthorized access, disclosure, or misuse.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              6. Your Rights
            </h2>
            <p>
              Depending on your location, you may have the right to access, correct, or delete your personal data, or to object to certain processing activities. To exercise any of these rights, contact us at <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#d9a441] hover:underline">{SITE_CONFIG.contact.email}</a>.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold text-white mb-4 border-b border-white/10 pb-3">
              7. Changes to This Policy
            </h2>
            <p>
              We may update this Privacy Policy periodically. The "Last updated" date at the top reflects the most recent revision. Continued use of our service after changes constitutes acceptance of the updated policy.
            </p>
          </section>
        </article>
      </div>
      <Footer />
    </main>
  );
}