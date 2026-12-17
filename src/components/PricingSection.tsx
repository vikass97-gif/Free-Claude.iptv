"use client";

import { useState } from "react";
import { Check, ShieldCheck, Zap, Sparkles } from "lucide-react";
import { PRICING_PLANS, createWhatsAppLink } from "@/lib/config";
import { DEVICE_TYPES } from "@/lib/config";

export default function PricingSection() {
  const [selectedDevice, setSelectedDevice] = useState(DEVICE_TYPES[0].name);
  const [billingCycle, setBillingCycle] = useState<"monthly" | "quarterly" | "annual">("annual");

  return (
    <section className="py-24 relative bg-glow" id="pricing">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            Transparent Subscription Plans
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Choose Your <span className="text-gradient-gold">Streaming Package</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70 mb-8">
            Instant activation across all your devices. No contracts, no cancellation fees, and backed by 24/7 VIP support.
          </p>

          {/* Billing Toggle Switch */}
          <div className="inline-flex items-center p-1.5 rounded-2xl glass border border-white/10 mb-8">
            <button
              onClick={() => setBillingCycle("monthly")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                billingCycle === "monthly"
                  ? "bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] shadow-lg shadow-[#d9a441]/20"
                  : "text-white/70 hover:text-white"
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle("quarterly")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                billingCycle === "quarterly"
                  ? "bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] shadow-lg shadow-[#d9a441]/20"
                  : "text-white/70 hover:text-white"
              }`}
            >
              3 Months (Save 30%)
            </button>
            <button
              onClick={() => setBillingCycle("annual")}
              className={`px-6 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all duration-300 ${
                billingCycle === "annual"
                  ? "bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] shadow-lg shadow-[#d9a441]/20"
                  : "text-white/70 hover:text-white"
              }`}
            >
              12 Months (Best Value)
            </button>
          </div>

          {/* Device Selector for WhatsApp */}
          <div className="max-w-md mx-auto glass p-4 rounded-2xl border border-white/10">
            <label className="block text-xs font-semibold uppercase tracking-wider text-white/60 mb-2">
              Select Your Primary Device for Setup:
            </label>
            <select
              value={selectedDevice}
              onChange={(e) => setSelectedDevice(e.target.value)}
              className="w-full bg-[#070709] border border-white/15 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-[#d9a441] transition-colors"
            >
              {DEVICE_TYPES.map((d) => (
                <option key={d.id} value={d.name} className="bg-[#070709] text-white">
                  {d.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {PRICING_PLANS.map((plan) => {
            const isPopular = plan.popular;
            const isTrial = plan.price === 0;
            const waLink = isTrial
              ? createWhatsAppLink("trial", plan.name, selectedDevice)
              : createWhatsAppLink("subscription", plan.name, selectedDevice);

            return (
              <div
                key={plan.id}
                className={`glass rounded-3xl p-8 flex flex-col justify-between relative transition-all duration-300 hover:scale-[1.02] ${
                  isPopular
                    ? "border-2 border-[#d9a441] shadow-2xl shadow-[#d9a441]/20 bg-gradient-to-b from-[#1a160d] via-[#0f0e12] to-[#070709]"
                    : "border border-white/10 hover:border-[#d9a441]/40"
                }`}
              >
                {/* Popular Badge */}
                {plan.badge && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] font-extrabold text-[11px] uppercase tracking-widest shadow-lg">
                    {plan.badge}
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-xl font-bold text-white">{plan.name}</h3>
                    {plan.savings && (
                      <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold">
                        {plan.savings}
                      </span>
                    )}
                  </div>

                  <div className="mb-6">
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl sm:text-5xl font-black text-white">
                        {isTrial ? "FREE" : `$${plan.price}`}
                      </span>
                      {!isTrial && <span className="text-white/50 text-sm font-medium">{plan.periodText}</span>}
                    </div>
                    {plan.originalPrice && (
                      <div className="text-xs text-white/40 line-through mt-1">
                        Regular Price: ${plan.originalPrice}
                      </div>
                    )}
                  </div>

                  {/* Features List */}
                  <div className="space-y-3 mb-8 pt-4 border-t border-white/10">
                    {plan.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-sm text-white/80">
                        <Check className="w-4 h-4 text-[#d9a441] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* CTA Button */}
                <a
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-3.5 px-4 rounded-xl font-bold text-sm tracking-wide text-center flex items-center justify-center gap-2 transition-all duration-300 ${
                    isPopular || isTrial
                      ? "bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] hover:shadow-lg hover:shadow-[#d9a441]/30"
                      : "glass border border-white/20 text-white hover:bg-white/10"
                  }`}
                >
                  <Zap className="w-4 h-4" />
                  <span>{isTrial ? "Request Free Trial" : "Subscribe via WhatsApp"}</span>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
