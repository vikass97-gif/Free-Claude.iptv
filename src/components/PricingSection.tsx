"use client";

import { useState } from "react";
import { Check, ShieldCheck, Zap, Sparkles, Tv, Lock } from "lucide-react";
import { PRICING_PLANS, createWhatsAppLink, DEVICE_TYPES } from "@/lib/config";

export default function PricingSection() {
  const [selectedDevice, setSelectedDevice] = useState(DEVICE_TYPES[0].name);
  const [connections, setConnections] = useState<number>(1);

  return (
    <section className="py-24 relative bg-glow overflow-hidden" id="pricing">
      {/* Background glow accents */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#d9a441]/5 blur-[160px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-[#d9a441]/40 text-[#d9a441] text-xs font-bold uppercase tracking-wider mb-5 shadow-lg shadow-[#d9a441]/10">
            <Sparkles className="w-4 h-4 text-[#d9a441]" />
            Transparent & Ultra-Fast Activation
          </div>
          <h2 className="text-3xl sm:text-5xl md:text-6xl font-black text-white tracking-tight mb-5 leading-tight">
            Select Your <span className="text-gradient-gold">Streaming Pass</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
            Instant credentials delivered directly to your device. Zero contracts, 7-day money-back guarantee & 99.9% server stability.
          </p>

          {/* Interactive Customization Controls Card */}
          <div className="mt-10 max-w-2xl mx-auto glass-strong p-6 rounded-3xl border border-white/10 shadow-2xl space-y-6">
            <div className="grid sm:grid-cols-2 gap-4 text-left">
              {/* Device Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2 flex items-center gap-1.5">
                  <Tv className="w-3.5 h-3.5 text-[#d9a441]" />
                  1. Your Device Type
                </label>
                <select
                  value={selectedDevice}
                  onChange={(e) => setSelectedDevice(e.target.value)}
                  className="w-full bg-[#070709] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d9a441] transition-all cursor-pointer font-medium"
                >
                  {DEVICE_TYPES.map((d) => (
                    <option key={d.id} value={d.name} className="bg-[#0b0c10] text-white">
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Connections Multiplier Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-white/70 mb-2 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#d9a441]" />
                  2. Simultaneous Connections
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setConnections(num)}
                      className={`py-2.5 px-3 rounded-xl text-xs font-bold border transition-all ${
                        connections === num
                          ? "bg-[#d9a441]/20 border-[#d9a441] text-[#d9a441] shadow-md"
                          : "bg-[#070709] border-white/10 text-white/60 hover:border-white/20 hover:text-white"
                      }`}
                    >
                      {num} {num === 1 ? "Screen" : "Screens"}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;
            const isTrial = plan.price === 0;

            // Adjust price dynamically if multi-connection selected
            const multiplier = connections === 1 ? 1 : connections === 2 ? 1.6 : 2.1;
            const finalPrice = isTrial ? 0 : Math.round(plan.price * multiplier * 100) / 100;

            const waLink = isTrial
              ? createWhatsAppLink("trial", plan.name, `${selectedDevice} (${connections} Screen${connections > 1 ? "s" : ""})`)
              : createWhatsAppLink("subscription", `${plan.name} (${connections} Screen${connections > 1 ? "s" : ""})`, selectedDevice);

            return (
              <div
                key={plan.id}
                className={`glass rounded-3xl p-7 flex flex-col justify-between relative transition-all duration-300 hover:translate-y-[-4px] ${
                  isPopular
                    ? "border-2 border-[#d9a441] shadow-2xl shadow-[#d9a441]/20 bg-gradient-to-b from-[#1a160d] via-[#0f0e12] to-[#070709]"
                    : "border border-white/10 hover:border-[#d9a441]/40"
                }`}
              >
                {/* Popular / Risk-Free Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709] font-black text-[10px] uppercase tracking-widest shadow-lg shadow-[#d9a441]/20 shrink-0 whitespace-nowrap">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white tracking-tight">{plan.name}</h3>
                    {plan.savings && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-extrabold">
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        {isTrial ? "FREE" : `$${finalPrice}`}
                      </span>
                      {!isTrial && (
                        <span className="text-white/50 text-xs font-medium uppercase tracking-wider">
                          / {plan.duration}
                        </span>
                      )}
                    </div>
                    {plan.originalPrice && !isTrial && (
                      <div className="text-xs text-white/40 line-through mt-1">
                        Regular Price: ${Math.round(plan.originalPrice * multiplier * 100) / 100}
                      </div>
                    )}
                    <div className="mt-2 text-[11px] text-[#d9a441] font-semibold flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{connections} Simultaneous Device Connection{connections > 1 ? "s" : ""}</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-white/80">
                        <div className="w-4 h-4 rounded-full bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <div className="space-y-3">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 px-4 rounded-xl font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all duration-300 shadow-md ${
                      isPopular || isTrial
                        ? "bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709] hover:shadow-xl hover:shadow-[#d9a441]/30 hover:scale-[1.02]"
                        : "glass border border-white/20 text-white hover:bg-white/10 hover:border-white/30"
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>{isTrial ? "Get 24h Instant Trial" : "Order via WhatsApp"}</span>
                  </a>

                  <div className="flex items-center justify-center gap-1 text-[10px] text-white/40 font-medium text-center">
                    <Lock className="w-3 h-3" />
                    <span>Instant Activation • 256-Bit SSL Encrypted</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Trust Guarantee Banner */}
        <div className="mt-16 glass p-6 sm:p-8 rounded-3xl border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-bold text-base">7-Day Money-Back Guarantee</h4>
              <p className="text-white/60 text-xs sm:text-sm">Not satisfied with your stream quality? Get a full refund within 7 days, no questions asked.</p>
            </div>
          </div>
          <a
            href="/faq"
            className="px-6 py-3 rounded-xl glass border border-white/15 text-xs font-bold text-white hover:bg-white/10 transition-colors whitespace-nowrap"
          >
            Read FAQ & Terms
          </a>
        </div>
      </div>
    </section>
  );
}
