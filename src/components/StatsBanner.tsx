import { Tv, ShieldCheck, Film, Users, Zap } from "lucide-react";

export default function StatsBanner() {
  const stats = [
    { label: "Live TV Channels", value: "20,000+", icon: Tv },
    { label: "VOD Movies & Shows", value: "100,000+", icon: Film },
    { label: "Uptime Stability", value: "99.9%", icon: Zap },
    { label: "Supported Devices", value: "All Major", icon: ShieldCheck },
  ];

  return (
    <section className="relative py-12 border-y border-white/10 bg-[#0a0a0e]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <div
                key={i}
                className="glass p-6 rounded-2xl border border-white/5 hover:border-[#d9a441]/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#d9a441]/10 text-[#d9a441] flex items-center justify-center mx-auto mb-3 group-hover:scale-110 transition-transform">
                  <Icon className="w-6 h-6" />
                </div>
                <div className="font-display font-extrabold text-3xl sm:text-4xl text-white mb-1 tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm font-medium text-white/60 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
