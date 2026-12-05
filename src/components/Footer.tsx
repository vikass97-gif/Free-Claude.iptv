import Link from "next/link";
import { Tv, MessageCircle, ShieldCheck, Mail, MapPin } from "lucide-react";
import { SITE_CONFIG, createWhatsAppLink } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-[#050507] border-t border-white/10 text-white/70 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d9a441] via-[#f0c978] to-[#f2813b] p-0.5 shadow-lg shadow-[#d9a441]/20 group-hover:scale-105 transition-transform duration-300">
                <div className="w-full h-full bg-[#070709] rounded-[10px] flex items-center justify-center">
                  <Tv className="w-5 h-5 text-[#d9a441]" />
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                  VELARIS<span className="text-[#d9a441]">STREAM</span>
                </span>
                <span className="text-[10px] font-medium text-white/50 tracking-widest uppercase -mt-1">
                  Premium IPTV
                </span>
              </div>
            </Link>
            <p className="text-sm text-white/60 leading-relaxed max-w-sm">
              {SITE_CONFIG.description}
            </p>
            <div className="flex items-center gap-4 text-xs font-semibold text-white/80">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#d9a441]" />
                99.9% Uptime SLA
              </span>
              <span>•</span>
              <span>Instant WhatsApp Activation</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="hover:text-[#d9a441] transition-colors">Home</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-[#d9a441] transition-colors">Pricing Plans</Link>
              </li>
              <li>
                <Link href="/free-trial" className="hover:text-[#d9a441] transition-colors">24h Free Trial</Link>
              </li>
              <li>
                <Link href="/devices" className="hover:text-[#d9a441] transition-colors">Supported Devices</Link>
              </li>
            </ul>
          </div>

          {/* Support & FAQ */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Customer Support
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/faq" className="hover:text-[#d9a441] transition-colors">Help & FAQ</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#d9a441] transition-colors">Contact Support</Link>
              </li>
              <li>
                <a
                  href={createWhatsAppLink("subscription", "Support Enquiry")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#d9a441] transition-colors flex items-center gap-1.5 text-[#d9a441]"
                >
                  <MessageCircle className="w-4 h-4" />
                  WhatsApp Live Chat
                </a>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-display font-bold text-white text-sm uppercase tracking-wider mb-5">
              Legal & Policies
            </h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/legal/privacy" className="hover:text-[#d9a441] transition-colors">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/legal/terms" className="hover:text-[#d9a441] transition-colors">Terms of Service</Link>
              </li>
              <li>
                <Link href="/legal/refund" className="hover:text-[#d9a441] transition-colors">Refund Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/10 text-center text-xs text-white/40">
          © 2026 {SITE_CONFIG.name}. All rights reserved. Designed for US & Canada audiences.
        </div>
      </div>
    </footer>
  );
}
