import Link from "next/link";
import { CATEGORIES_DATA } from "@/lib/data";
import { ArrowRight, Sparkles } from "lucide-react";

const categoryImages: Record<string, string> = {
  "Live US & UK TV": "https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80",
  "Live Sports & PPV": "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=800&q=80",
  "Movies Vault (VOD)": "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=800&q=80",
  "Series & Binge Boxsets": "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?auto=format&fit=crop&w=800&q=80",
  "Kids & Family": "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80",
  "International Networks": "https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&q=80",
};

export default function CategoriesGrid() {
  return (
    <section className="py-24 relative bg-[#070709] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
              <Sparkles className="w-3.5 h-3.5" />
              Content Discovery
            </div>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
              Explore Our <span className="text-gradient-gold">Streaming Vault</span>
            </h2>
          </div>
          <p className="text-white/70 max-w-md text-sm sm:text-base">
            From premier sports network passes to full VOD boxsets and 4K cinema releases, VelarisStream has everything configured for your home.
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {CATEGORIES_DATA.map((cat, idx) => {
            const bgImage = categoryImages[cat.name] || "https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?auto=format&fit=crop&w=800&q=80";
            return (
              <div
                key={idx}
                className="relative rounded-3xl overflow-hidden border border-white/10 hover:border-[#d9a441]/55 transition-all duration-500 group min-h-[320px] flex flex-col justify-end p-8"
              >
                {/* Background Image with Dark Cinematic Gradient Overlay */}
                <div
                  className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-700 opacity-40 group-hover:opacity-55"
                  style={{ backgroundImage: `url(${bgImage})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#070709] via-[#070709]/80 to-transparent" />

                {/* Content */}
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-3">
                    <span className="px-3 py-1 rounded-full bg-[#d9a441]/20 text-[#d9a441] text-[11px] font-extrabold uppercase tracking-widest border border-[#d9a441]/40 backdrop-blur-md">
                      {cat.tag}
                    </span>
                    <span className="text-xs font-semibold text-white/70">{cat.count}</span>
                  </div>
                  <h3 className="text-2xl font-extrabold text-white mb-2 group-hover:text-[#d9a441] transition-colors">
                    {cat.name}
                  </h3>
                  <p className="text-white/70 text-sm leading-relaxed mb-6 line-clamp-2">
                    {cat.description}
                  </p>

                  <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                    <span className="text-xs font-bold text-white/60 group-hover:text-white transition-colors">
                      Available in 4K & FHD
                    </span>
                    <div className="w-8 h-8 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center text-white group-hover:bg-[#d9a441] group-hover:text-[#070709] transition-all">
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
