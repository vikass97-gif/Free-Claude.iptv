import { Tv, Film, Trophy, Zap, Laptop, Headphones, Shield, CheckCircle } from "lucide-react";
import { FEATURES_DATA } from "@/lib/data";

const iconMap: Record<string, any> = {
  Tv,
  Film,
  Trophy,
  Zap,
  Laptop,
  Headphones,
};

export default function Features() {
  return (
    <section className="py-24 relative bg-glow">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            <Shield className="w-3.5 h-3.5" />
            Why Choose VelarisStream
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Engineered for <span className="text-gradient-gold">Unmatched Performance</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70">
            We operate dedicated high-throughput streaming clusters optimized for low latency, zero channel stutter, and maximum clarity.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES_DATA.map((feature, idx) => {
            const Icon = iconMap[feature.icon] || Tv;
            return (
              <div
                key={idx}
                className="glass p-8 rounded-2xl border border-white/10 hover:border-[#d9a441]/40 transition-all duration-300 hover:-translate-y-1 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#d9a441]/20 to-[#f2813b]/10 text-[#d9a441] border border-[#d9a441]/30 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Icon className="w-7 h-7" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#d9a441] transition-colors">
                  {feature.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Technical Guarantee Banner */}
        <div className="mt-16 glass-strong p-8 rounded-3xl border border-[#d9a441]/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#d9a441] text-[#070709] flex items-center justify-center shrink-0 font-bold">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-lg font-bold text-white">Guaranteed Anti-Buffer Architecture</h4>
              <p className="text-sm text-white/70">
                Our servers adapt dynamically to your network bandwidth, rendering crystal-clear streams on 4K, 1080p, and 720p setups.
              </p>
            </div>
          </div>
          <div className="shrink-0">
            <span className="px-4 py-2 rounded-xl bg-[#d9a441]/10 text-[#d9a441] border border-[#d9a441]/30 text-xs font-bold uppercase tracking-wider">
              99.9% Server SLA
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
