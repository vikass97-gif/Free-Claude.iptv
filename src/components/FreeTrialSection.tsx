"use client";

import { useState } from "react";
import { Zap, CheckCircle2, Smartphone, ShieldCheck, ArrowRight } from "lucide-react";
import { DEVICE_TYPES, createWhatsAppLink } from "@/lib/config";

export default function FreeTrialSection() {
  const [device, setDevice] = useState(DEVICE_TYPES[0].name);
  const [name, setName] = useState("");

  const trialLink = createWhatsAppLink("trial", undefined, device);

  return (
    <section className="py-24 relative bg-[#070709] border-t border-white/10" id="trial">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-strong rounded-3xl p-8 sm:p-14 border border-[#d9a441]/30 relative overflow-hidden">
          {/* Background glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#d9a441]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-6">
                <Zap className="w-3.5 h-3.5" />
                100% Risk-Free Test
              </div>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-6">
                Test Drive <span className="text-gradient-gold">20,000+ Channels</span> Free for 24 Hours
              </h2>
              <p className="text-white/70 text-base sm:text-lg mb-8 leading-relaxed">
                Experience crystal-clear 4K streams, zero buffering, and full EPG guides on your own device with zero credit card required.
              </p>

              <div className="space-y-4 mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#d9a441]/20 text-[#d9a441] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-white/90 text-sm font-medium">Instant WhatsApp delivery in under 3 minutes</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#d9a441]/20 text-[#d9a441] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-white/90 text-sm font-medium">Full access to all live sports, US networks, and VOD</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-[#d9a441]/20 text-[#d9a441] flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                  <span className="text-white/90 text-sm font-medium">No obligation to buy or automatic renewals</span>
                </div>
              </div>
            </div>

            {/* Trial Request Box */}
            <div className="glass p-8 rounded-2xl border border-white/15">
              <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-[#d9a441]" />
                Request Free Trial via WhatsApp
              </h3>

              <div className="space-y-5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                    Your Name (Optional):
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. John Smith"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-[#070709] border border-white/15 rounded-xl px-4 py-3 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#d9a441]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
                    Select Your Streaming Device:
                  </label>
                  <select
                    value={device}
                    onChange={(e) => setDevice(e.target.value)}
                    className="w-full bg-[#070709] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d9a441]"
                  >
                    {DEVICE_TYPES.map((d) => (
                      <option key={d.id} value={d.name} className="bg-[#070709] text-white">
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>

                <a
                  href={trialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] font-extrabold text-base tracking-wide flex items-center justify-center gap-2 hover:shadow-xl hover:shadow-[#d9a441]/30 transition-all duration-300 group"
                >
                  <Zap className="w-5 h-5 fill-[#070709]" />
                  <span>Connect on WhatsApp for Trial</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>

                <div className="text-center text-xs text-white/40">
                  🔒 Secure instant routing directly to our verified support team.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
