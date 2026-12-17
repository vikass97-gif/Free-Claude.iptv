"use client";

import Link from "next/link";
import Image from "next/image";
import { Play, Zap, Shield, Sparkles, Tv, Film, Trophy, Star, Volume2, Maximize2, Radio } from "lucide-react";

export default function Hero() {
  const trendingChannels = [
    { name: "USA Network 4K", category: "Live Sports & Entertainment", time: "LIVE • 60 FPS", badge: "UHD" },
    { name: "ESPN Premium HD", category: "Live Football & UFC Pass", time: "LIVE NOW", badge: "60 FPS" },
    { name: "Sky Sports Main Event", category: "Premier League & F1 4K", time: "MATCHDAY", badge: "4K HDR" },
    { name: "HBO Cinema East", category: "Blockbuster 4K Premiere", time: "STARTING", badge: "Dolby Atmos" },
  ];

  return (
    <section className="relative min-h-[95vh] pt-32 pb-20 flex items-center justify-center overflow-hidden bg-glow">
      {/* Background Subtle Mesh and Ambient Glows */}
      <div className="absolute inset-0 bg-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-[#d9a441]/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-[#f2813b]/10 rounded-full blur-[130px] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center z-10">
        {/* US Badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-[#d9a441]/30 mb-8 animate-in fade-in slide-in-from-bottom-3 duration-700">
          <span className="flex h-2 w-2 rounded-full bg-[#d9a441] animate-ping" />
          <span className="text-xs font-semibold uppercase tracking-wider text-[#d9a441] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-[#d9a441]" />
            #1 Rated Streaming Service in North America
          </span>
        </div>

        {/* Main Title */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-white tracking-tight leading-[1.08] max-w-5xl mx-auto mb-6">
          Stream <span className="text-gradient-gold">20,000+ Channels</span> & VOD in Pure <span className="underline decoration-[#d9a441]/40 underline-offset-8">4K Ultra HD</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-white/70 max-w-3xl mx-auto mb-10 leading-relaxed font-normal">
          Instant access to all major US & international live channels, Sunday football, PPV fights, and 100,000+ blockbuster movies with 99.9% anti-freeze server guarantee.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14">
          <Link
            href="/pricing"
            className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#d9a441] via-[#f0c978] to-[#f2813b] text-[#070709] font-extrabold text-base tracking-wide hover:shadow-xl hover:shadow-[#d9a441]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2.5 group"
          >
            <Zap className="w-5 h-5 text-[#070709] fill-[#070709]" />
            <span>Explore Subscription Plans</span>
          </Link>

          <Link
            href="/free-trial"
            className="w-full sm:w-auto px-8 py-4 rounded-xl glass border border-white/15 text-white font-bold text-base hover:bg-white/10 hover:border-white/30 transition-all duration-300 flex items-center justify-center gap-2.5"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Get 24h Free Trial</span>
          </Link>
        </div>

        {/* Professional Smart TV Streaming Interface Mockup */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden border border-[#d9a441]/30 shadow-2xl shadow-black/90 bg-[#0b0c10] text-left">
          {/* Smart TV / Player Window Titlebar */}
          <div className="flex items-center justify-between px-6 py-3.5 bg-[#14151c]/90 border-b border-white/10 text-xs text-white/60">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
              <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
              <span className="ml-3 font-semibold text-white/90 tracking-wide flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-[#d9a441] animate-pulse" />
                VELARIS STREAM • PLAYER 4K HDR
              </span>
            </div>
            <div className="flex items-center gap-4">
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 font-semibold border border-emerald-500/30 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                SERVER ONLINE • 60 FPS
              </span>
              <Volume2 className="w-4 h-4 text-white/40 hidden sm:block" />
              <Maximize2 className="w-4 h-4 text-white/40 hidden sm:block" />
            </div>
          </div>

          {/* Main Interface: Live Video Player + EPG / Channel Guide Sidebar */}
          <div className="grid grid-cols-1 lg:grid-cols-3">
            {/* Live Player Screen (2 cols on large screen) */}
            <div className="relative lg:col-span-2 h-[280px] sm:h-[400px] overflow-hidden bg-black group">
              <Image
                src="https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=1200&q=80"
                alt="VelarisStream Premium 4K Movie Experience"
                className="w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                priority
                blurDataURL="data:image/svg+xml,%3Csvg viewBox='0 0 1200 800' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 0h1200v800H0z' fill='%231e1e1e'/%3E%3C/svg%3E"
                width={1200}
                height={800}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b0c10] via-black/30 to-black/40" />

              {/* On-Screen Channel Overlay Info */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <span className="px-3 py-1 rounded-md bg-red-600 text-white font-extrabold text-[11px] tracking-widest uppercase flex items-center gap-1.5 shadow-lg">
                  <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                  LIVE NOW
                </span>
                <span className="px-2.5 py-1 rounded-md glass-strong border border-white/20 text-[#d9a441] font-bold text-xs">
                  4K ULTRA HD • 60FPS
                </span>
              </div>

              {/* Player Bottom Bar */}
              <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between z-20">
                <div>
                  <div className="text-xs text-[#d9a441] font-semibold tracking-wider uppercase mb-1">
                    NOW PLAYING • CH 001
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-white drop-shadow-md">
                    Premier League: Man City vs Arsenal
                  </h3>
                  <p className="text-white/70 text-xs sm:text-sm">
                    English Commentary • Dolby Digital Plus 5.1 • Zero Buffer Stream
                  </p>
                </div>
                <div className="hidden sm:flex items-center gap-2">
                  <span className="px-3 py-1 rounded-lg bg-[#d9a441]/20 border border-[#d9a441]/40 text-[#d9a441] text-xs font-bold">
                    Anti-Freeze 9.2
                  </span>
                </div>
              </div>
            </div>

            {/* Smart EPG TV Guide Column */}
            <div className="bg-[#101117] border-t lg:border-t-0 lg:border-l border-white/10 p-5 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-white/50 flex items-center gap-1.5">
                    <Tv className="w-3.5 h-3.5 text-[#d9a441]" />
                    Live EPG Channel Guide
                  </span>
                  <span className="text-[11px] text-[#d9a441] font-semibold">20,450 Channels</span>
                </div>

                <div className="space-y-2.5">
                  {trendingChannels.map((ch, idx) => (
                    <div
                      key={idx}
                      className={`p-3 rounded-xl border transition-all duration-200 cursor-pointer ${
                        idx === 0
                          ? "bg-[#d9a441]/10 border-[#d9a441]/40 text-white"
                          : "bg-white/[0.03] border-white/5 hover:bg-white/[0.07] hover:border-white/20 text-white/80"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-xs font-extrabold text-white flex items-center gap-2">
                          <span className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-[#d9a441] animate-ping" : "bg-white/40"}`} />
                          {ch.name}
                        </span>
                        <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/10 text-[#d9a441]">
                          {ch.badge}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-white/50">
                        <span className="truncate pr-2">{ch.category}</span>
                        <span className="text-emerald-400 font-semibold shrink-0">{ch.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom VOD Teaser Pill */}
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs text-white/60">
                <span className="flex items-center gap-1.5">
                  <Film className="w-3.5 h-3.5 text-[#d9a441]" />
                  100K+ Movies in VOD Library
                </span>
                <span className="text-[#d9a441] font-semibold text-[11px]">Instant Play</span>
              </div>
            </div>
          </div>
        </div>

        {/* Feature Pill Highlights */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto pt-16 border-t border-white/10 mt-16">
          <div className="glass px-4 py-3 rounded-xl flex items-center justify-center gap-2.5">
            <Tv className="w-4 h-4 text-[#d9a441]" />
            <span className="text-xs sm:text-sm font-semibold text-white/90">20,000+ Live Channels</span>
          </div>
          <div className="glass px-4 py-3 rounded-xl flex items-center justify-center gap-2.5">
            <Trophy className="w-4 h-4 text-[#d9a441]" />
            <span className="text-xs sm:text-sm font-semibold text-white/90">All Sports & PPV</span>
          </div>
          <div className="glass px-4 py-3 rounded-xl flex items-center justify-center gap-2.5">
            <Film className="w-4 h-4 text-[#d9a441]" />
            <span className="text-xs sm:text-sm font-semibold text-white/90">100,000+ VOD Movies</span>
          </div>
          <div className="glass px-4 py-3 rounded-xl flex items-center justify-center gap-2.5">
            <Shield className="w-4 h-4 text-[#d9a441]" />
            <span className="text-xs sm:text-sm font-semibold text-white/90">99.9% Uptime Guarantee</span>
          </div>
        </div>

        {/* Trust metrics */}
        <div className="mt-12 flex items-center justify-center gap-6 text-xs text-white/50">
          <div className="flex items-center gap-1 text-[#d9a441]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-[#d9a441] text-[#d9a441]" />
            ))}
          </div>
          <span className="font-medium text-white/80">4.9 / 5 Rating from US Customers</span>
          <span className="hidden sm:inline">•</span>
          <span className="hidden sm:inline font-medium text-white/80">No Contracts • Instant Activation</span>
        </div>
      </div>
    </section>
  );
}