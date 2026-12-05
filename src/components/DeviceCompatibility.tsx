import { Flame, Tv2, Smartphone, Apple, Monitor, HardDrive, Check } from "lucide-react";
import { DEVICES_DATA } from "@/lib/data";
import Link from "next/link";

const deviceIcons: Record<string, any> = {
  Flame,
  Tv2,
  Smartphone,
  Apple,
  Monitor,
  HardDrive,
};

export default function DeviceCompatibility() {
  return (
    <section className="py-24 relative bg-glow border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            Universal Hardware Support
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Stream on <span className="text-gradient-gold">Any Screen, Anywhere</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70">
            VelarisStream installs seamlessly on your favorite device in under 3 minutes. Compatible with all leading IPTV applications.
          </p>
        </div>

        {/* Devices Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DEVICES_DATA.map((dev, i) => {
            const Icon = deviceIcons[dev.icon] || Tv2;
            return (
              <div
                key={i}
                className="glass p-8 rounded-3xl border border-white/10 hover:border-[#d9a441]/40 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-14 h-14 rounded-2xl bg-[#d9a441]/10 text-[#d9a441] border border-[#d9a441]/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <Icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#d9a441] transition-colors">
                    {dev.name}
                  </h3>
                  <p className="text-white/70 text-sm mb-6 leading-relaxed">
                    {dev.description}
                  </p>
                </div>

                <div>
                  <div className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3">
                    Recommended Apps:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {dev.popularApps.map((app, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-xs font-medium text-white/80"
                      >
                        {app}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Setup CTA Footer */}
        <div className="mt-16 text-center">
          <Link
            href="/devices"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl glass border border-[#d9a441]/40 text-[#d9a441] font-bold text-sm hover:bg-[#d9a441] hover:text-[#070709] transition-all duration-300"
          >
            <span>View Full Device Setup Instructions</span>
            <Check className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
