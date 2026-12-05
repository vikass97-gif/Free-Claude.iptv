import { STEPS_DATA } from "@/lib/data";

export default function HowItWorks() {
  return (
    <section className="py-24 relative bg-[#070709] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            Simple 4-Step Process
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            How to Get Started with <span className="text-gradient-gold">VelarisStream</span>
          </h2>
          <p className="text-base sm:text-lg text-white/70">
            No technicians, no hardware waiting, and zero complex wiring. Instant digital setup on your current TV or device.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {STEPS_DATA.map((step, idx) => (
            <div
              key={idx}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-[#d9a441]/40 transition-all duration-300 relative flex flex-col justify-between group"
            >
              <div>
                <div className="font-display font-black text-5xl text-white/10 group-hover:text-[#d9a441]/40 transition-colors mb-4">
                  {step.number}
                </div>
                <h3 className="text-xl font-bold text-white mb-3 tracking-tight group-hover:text-[#d9a441] transition-colors">
                  {step.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-white/40">
                <span>Step {idx + 1} of 4</span>
                <span className="text-[#d9a441] font-semibold">Fast Onboarding</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
