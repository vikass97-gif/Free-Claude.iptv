"use client";

import { Zap, Sparkles } from "lucide-react";
import Link from "next/link";

export default function AnnouncementBar() {
  return (
    <div className="bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709] py-2 px-4 text-xs font-bold tracking-wide relative z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between sm:justify-center gap-4">
        <div className="flex items-center gap-2">
          <span className="flex h-2 w-2 rounded-full bg-black animate-ping" />
          <span className="flex items-center gap-1.5 uppercase">
            <Sparkles className="w-3.5 h-3.5 fill-black" />
            Limited Offer: Save 50% on 12-Month Plans
          </span>
        </div>
        <Link
          href="/pricing"
          className="hidden sm:inline-flex items-center gap-1 underline underline-offset-4 hover:opacity-80 transition-opacity font-extrabold"
        >
          Claim Subscription <Zap className="w-3 h-3 fill-black" />
        </Link>
      </div>
    </div>
  );
}
