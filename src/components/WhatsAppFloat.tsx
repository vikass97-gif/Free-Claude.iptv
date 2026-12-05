"use client";

import { useState } from "react";
import { createWhatsAppLink } from "@/lib/config";
import { Zap } from "lucide-react";

export default function WhatsAppFloat() {
  const [mode, setMode] = useState<"trial" | "subscription">("subscription");

  const trialLink = createWhatsAppLink("trial", undefined, undefined);
  const subLink = createWhatsAppLink("subscription", undefined, undefined);

  return (
    <div className="fixed bottom-8 right-4 lg:bottom-12 lg:right-6 z-50">
      {/* Floating Subscription Button (Primary - Larger, Gold) */}
      <a
        href={subLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-gradient-to-r from-[#d9a441] to-[#f2813b] flex items-center justify-center text-[2xl] font-bold text-[#070709] hover:shadow-lg hover:shadow-[#d9a441]/30 hover:scale-[1.05] transition-all duration-300 flex items-center justify-center gap-1.5 shadow-2xl shadow-[#d9a441]/20"
        aria-label="WhatsApp Customer Support"
        aria-describedby="waFloat"
      >
        <Zap className="w-6 h-6 text-[#070709]" />
      </a>

      {/* Floating Trial Button (Secondary - Smaller, Muted) */}
      {/*
      Since this is inline JSX, we can't use conditional rendering logic with `className` in a single string easily for complex states. Let's keep it simple:
      Actually let's just have one button with a toggle, or two distinct buttons.
      Let's add a hover text change? No, let's just do a single prominent primary button to match the design direction, or two clearly distinct ones.
      Let's use two buttons: Primary 'Subscribe' and secondary 'Free Trial'.
      */}
      <a
        href={trialLink}
        target="_blank"
        rel="noopener noreferrer"
        className="w-12 h-12 rounded-full bg-[#070709]/20 border border-[#d9a441]/30 flex items-center justify-center text-[#d9a441] hover:bg-[#d9a441] hover:text-[#070709] hover:shadow-lg hover:shadow-[#d9a441]/25 transition-all duration-300 flex items-center justify-center gap-1.5"
        aria-label="Request Free 24h Trial on WhatsApp"
        aria-describedby="waFloatTrial"
      >
        <Zap className="w-5 h-5 text-[#d9a441]" />
      </a>
    </div>
  );
}