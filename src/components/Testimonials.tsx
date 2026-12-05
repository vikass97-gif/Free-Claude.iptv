"use client";

import { Star } from "lucide-react";
import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Michael R.",
    location: "Toronto, Canada",
    review: "Finally found a stable stream for Premier League matches. The 4K quality is incredible on my Firestick 4K Max. Zero buffering during the Sunday game.",
    rating: 5,
  },
  {
    name: "Sarah J.",
    location: "New York, USA",
    review: "Super fast activation via WhatsApp. The EPG guide is organized perfectly and the VOD library has more movies than I can watch in a lifetime. Highly recommend.",
    rating: 5,
  },
  {
    name: "David K.",
    location: "Vancouver, Canada",
    review: "Tried 3 other providers before this. VelarisStream is the only one that actually supports multi-screen properly. Best value for money for an annual plan.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 bg-[#070709] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4">Trusted by 10,000+ Streamers</h2>
        <p className="text-white/60 mb-12">See why our customers in the US and Canada choose VelarisStream.</p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -5 }}
              className="glass p-8 rounded-2xl border border-white/10 text-left hover:border-[#d9a441]/30 transition-all duration-300"
            >
              <div className="flex text-[#d9a441] mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-[#d9a441]" />
                ))}
              </div>
              <p className="text-white/80 mb-6 leading-relaxed italic">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#d9a441] to-[#f2813b] flex items-center justify-center font-bold text-black">
                  {t.name[0]}
                </div>
                <div>
                  <div className="text-white font-bold text-sm">{t.name}</div>
                  <div className="text-white/40 text-xs">{t.location}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
