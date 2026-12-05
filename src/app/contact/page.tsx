import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { MessageCircle, Mail, MapPin, Clock, ShieldCheck } from "lucide-react";
import { SITE_CONFIG, createWhatsAppLink } from "@/lib/config";

export const metadata = {
  title: "Contact Us & Support | VelarisStream",
  description: "Get in touch with VelarisStream 24/7 customer support via WhatsApp or email for instant assistance and subscription inquiries.",
};

export default function ContactPage() {
  const waLink = createWhatsAppLink("subscription", "Support Inquiry");

  return (
    <main className="relative pt-32 pb-24 bg-glow min-h-screen">
      <Navbar />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            24/7 Support Desk
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            We're Here to <span className="text-gradient-gold">Help You</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70">
            Have questions about activation, supported apps, or custom connections? Contact our support team on WhatsApp for fastest assistance.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
          {/* Support Channels */}
          <div className="space-y-6">
            <div className="glass p-8 rounded-3xl border border-[#d9a441]/30">
              <div className="w-12 h-12 rounded-xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center mb-6">
                <MessageCircle className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">WhatsApp Live Chat</h3>
              <p className="text-white/70 text-sm mb-6 leading-relaxed">
                Connect directly with our onboarding specialists for instant account activation, subscription purchases, and live support.
              </p>
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] font-bold text-sm hover:shadow-lg hover:shadow-[#d9a441]/25 transition-all"
              >
                <span>Chat on WhatsApp</span>
              </a>
            </div>

            <div className="glass p-8 rounded-3xl border border-white/10">
              <div className="w-12 h-12 rounded-xl bg-white/5 text-white flex items-center justify-center mb-6">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">Email Technical Support</h3>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                For detailed technical questions, partnership inquiries, or non-urgent ticket requests:
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="text-[#d9a441] font-semibold text-sm hover:underline"
              >
                {SITE_CONFIG.contact.email}
              </a>
            </div>
          </div>

          {/* Business Info & Guarantees */}
          <div className="glass-strong p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-bold text-white mb-6">Support Commitments</h3>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">24/7 Response Time</h4>
                    <p className="text-white/60 text-sm">Average WhatsApp response time: under 5 minutes.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">USA & Canada Regional Support</h4>
                    <p className="text-white/60 text-sm">Dedicated support tailored for North American stream formats.</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-base">Setup Assistance</h4>
                    <p className="text-white/60 text-sm">Step-by-step remote walkthrough for Firestick, Smart TV & Android.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/10 text-xs text-white/50">
              Note: Never share account passwords or credit card details via unencrypted messages.
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
