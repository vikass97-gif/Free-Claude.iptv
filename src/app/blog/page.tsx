import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookOpen, Search } from "lucide-react";
import Link from "next/link";

export const metadata = {
  title: "Streaming Guides & Support | VelarisStream",
  description: "Expert guides for setting up, optimizing, and troubleshooting your IPTV streaming experience on Firestick, Smart TV, and more.",
};

// Mock data for blog posts - this will be replaced with real markdown later
const posts = [
  {
    id: "install-firestick",
    title: "How to Install IPTV on Amazon Firestick (The Expert Guide)",
    excerpt: "Learn the professional way to configure TiviMate and Smarters on your Firestick for maximum performance.",
    date: "Nov 16, 2026",
  },
  {
    id: "optimize-buffering",
    title: "Why Is My Streaming Buffering? How to Fix It Instantly.",
    excerpt: "From ISP throttling to Wi-Fi channel interference, discover the real technical fixes to stop buffering.",
    date: "Nov 16, 2026",
  },
  {
    id: "tivimate-vs-smarters",
    title: "TiviMate vs IPTV Smarters: Which App Should You Use?",
    excerpt: "A deep dive into the user experience, performance, and features of the two most popular IPTV players.",
    date: "Nov 16, 2026",
  },
];

export default function BlogPage() {
  return (
    <main className="relative pt-32 pb-24 bg-[#070709] min-h-screen">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full glass border border-[#d9a441]/30 text-[#d9a441] text-xs font-semibold uppercase tracking-wider mb-4">
            <BookOpen className="w-3.5 h-3.5" />
            Expert Knowledge Hub
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Streaming <span className="text-gradient-gold">Guides & Resources</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <Link
              key={post.id}
              href={`/blog/${post.id}`}
              className="glass p-8 rounded-3xl border border-white/10 hover:border-[#d9a441]/40 transition-all duration-300 group block"
            >
              <div className="text-xs text-[#d9a441] font-medium mb-3">{post.date}</div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-[#d9a441] transition-colors leading-snug">
                {post.title}
              </h3>
              <p className="text-white/70 text-sm leading-relaxed">{post.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
