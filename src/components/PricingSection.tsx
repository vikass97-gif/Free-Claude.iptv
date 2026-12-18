"use client";

import { useState } from "react";
import { Check, ShieldCheck, Zap, Sparkles, Tv, Lock, Flame, Star, Award } from "lucide-react";
import { PRICING_PLANS, createWhatsAppLink, DEVICE_TYPES } from "@/lib/config";

export default function PricingSection() {
  const [selectedDevice, setSelectedDevice] = useState(DEVICE_TYPES[0].name);
  const [connections, setConnections] = useState<number>(1);
  const [billingCycle, setBillingCycle] = useState<"annual" | "monthly">("annual");

  return (
    <section className="py-24 relative bg-[#070709] overflow-hidden" id="pricing">
      {/* Background Lighting Effects */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[450px] bg-gradient-to-tr from-[#d9a441]/10 to-[#f2813b]/10 blur-[180px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#d9a441]/5 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#d9a441]/10 border border-[#d9a441]/30 text-[#d9a441] text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-[#d9a441]" />
            Premium IPTV Subscription Plans
          </div>
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tight mb-6 leading-tight">
            Choose Your <span className="text-gradient-gold">Unlimited Pass</span>
          </h2>
          <p className="text-base sm:text-xl text-white/70 leading-relaxed max-w-2xl mx-auto">
            Instant WhatsApp activation, 99.9% anti-freeze guaranteed servers, and 24/7 dedicated customer care.
          </p>

          {/* Interactive Customizer Bar */}
          <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-[#0f1015]/80 border border-white/10 backdrop-blur-xl shadow-2xl space-y-6 max-w-3xl mx-auto">
            <div className="grid sm:grid-cols-2 gap-6 text-left">
              {/* Step 1: Device Selection */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#d9a441] mb-2.5 flex items-center gap-2">
                  <Tv className="w-4 h-4 text-[#d9a441]" />
                  1. Select Your Device
                </label>
                <select
                  value={selectedDevice}
                  onChange={(e) => setSelectedDevice(e.target.value)}
                  className="w-full bg-[#070709] border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-[#d9a441] focus:ring-1 focus:ring-[#d9a441] transition-all cursor-pointer font-medium"
                >
                  {DEVICE_TYPES.map((d) => (
                    <option key={d.id} value={d.name} className="bg-[#0b0c10] text-white">
                      {d.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Step 2: Screen Count Multiplier */}
              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-[#d9a441] mb-2.5 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#d9a441]" />
                  2. Simultaneous Screens
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[1, 2, 3].map((num) => (
                    <button
                      key={num}
                      type="button"
                      onClick={() => setConnections(num)}
                      className={`py-3 px-3 rounded-xl text-xs font-bold border transition-all duration-200 ${
                        connections === num
                          ? "bg-[#d9a441] border-[#d9a441] text-[#070709] shadow-lg shadow-[#d9a441]/20 font-black"
                          : "bg-[#070709] border-white/10 text-white/70 hover:border-white/20 hover:text-white"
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

            // Multi-connection pricing calculation
            const multiplier = connections === 1 ? 1 : connections === 2 ? 1.6 : 2.1;
            const finalPrice = isTrial ? 0 : Math.round(plan.price * multiplier * 100) / 100;
            const regularPrice = plan.originalPrice ? Math.round(plan.originalPrice * multiplier * 100) / 100 : null;

            const waLink = isTrial
              ? createWhatsAppLink("trial", plan.name, `${selectedDevice} (${connections} Screen${connections > 1 ? "s" : ""})`)
              : createWhatsAppLink("subscription", `${plan.name} (${connections} Screen${connections > 1 ? "s" : ""})`, selectedDevice);

            return (
              <div
                key={plan.id}
                className={`relative rounded-3xl p-7 flex flex-col justify-between transition-all duration-300 ${
                  isPopular
                    ? "bg-gradient-to-b from-[#1c1810] via-[#0f0e13] to-[#0a0a0e] border-2 border-[#d9a441] shadow-2xl shadow-[#d9a441]/20 scale-[1.02]"
                    : isTrial
                    ? "bg-[#0e0f14] border border-emerald-500/40 hover:border-emerald-500 transition-colors"
                    : "bg-[#0e0f14] border border-white/10 hover:border-[#d9a441]/40"
                }`}
              >
                {/* Popular / Badge */}
                {plan.badge && (
                  <div
                    className={`absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-black uppercase tracking-widest shadow-lg flex items-center gap-1 whitespace-nowrap ${
                      isPopular
                        ? "bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709]"
                        : "bg-emerald-500 text-black"
                    }`}
                  >
                    {isPopular ? <Flame className="w-3 h-3 fill-current" /> : <Star className="w-3 h-3 fill-current" />}
                    <span>{plan.badge}</span>
                  </div>
                )}

                <div>
                  {/* Title & Savings Pill */}
                  <div className="flex items-center justify-between mb-4 pt-2">
                    <h3 className="text-xl font-extrabold text-white">{plan.name}</h3>
                    {plan.savings && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-black">
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  {/* Price Box */}
                  <div className="mb-6 pb-6 border-b border-white/10">
                    <div className="flex items-baseline gap-1.5">
                      <span className="text-4xl sm:text-5xl font-black text-white tracking-tight">
                        {isTrial ? "FREE" : `$${finalPrice}`}
                      </span>
                      {!isTrial && (
                        <span className="text-white/50 text-xs font-semibold uppercase tracking-wider">
                          / {plan.duration}
                        </span>
                      )}
                    </div>
                    {regularPrice && !isTrial && (
                      <div className="text-xs text-white/40 line-through mt-1 font-medium">
                        Regular Price: ${regularPrice}
                      </div>
                    )}
                    <div className="mt-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] text-[#d9a441] font-semibold">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>{connections} Connection{connections > 1 ? "s" : ""} Included</span>
                    </div>
                  </div>

                  {/* Features List */}
                  <div className="space-y-3.5 mb-8">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-3 text-xs sm:text-sm text-white/80">
                        <div className="w-4 h-4 rounded-full bg-[#d9a441]/15 text-[#d9a441] flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                        <span className="leading-snug">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Action Button */}
                <div className="space-y-3 pt-4">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-full py-4 px-4 rounded-xl font-black text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all duration-300 ${
                      isPopular
                        ? "bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709] hover:shadow-xl hover:shadow-[#d9a441]/30 hover:scale-[1.02]"
                        : isTrial
                        ? "bg-emerald-500 hover:bg-emerald-400 text-black font-extrabold hover:scale-[1.02]"
                        : "bg-white/10 hover:bg-white/20 border border-white/20 text-white"
                    }`}
                  >
                    <Zap className="w-4 h-4 fill-current" />
                    <span>{isTrial ? "Request Free 24h Trial" : "Subscribe on WhatsApp"}</span>
                  </a>

                  <div className="flex items-center justify-center gap-1.5 text-[10px] text-white/40 font-semibold text-center">
                    <Lock className="w-3 h-3 text-[#d9a441]" />
                    <span>Instant Activation • 24/7 VIP Support</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Feature Comparison Highlights */}
        <div className="mt-16 bg-[#0e0f14] p-8 sm:p-10 rounded-3xl border border-white/10 grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-base mb-1">Instant Account Delivery</h4>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                Receive your setup credentials immediately after order confirmation via WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-base mb-1">99.9% Server Anti-Freeze</h4>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                Powered by dedicated CDN load-balancing to eliminate buffering during big sports events.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-white font-extrabold text-base mb-1">7-Day Satisfaction Guarantee</h4>
              <p className="text-white/60 text-xs sm:text-sm leading-relaxed">
                Test our quality risk-free. If you are not satisfied, request a full refund within 7 days.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
