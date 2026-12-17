"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Tv, Menu, X, Zap, ShieldCheck, ChevronRight } from "lucide-react";
import { SITE_CONFIG, createWhatsAppLink } from "@/lib/config";
import AnnouncementBar from "./AnnouncementBar";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Pricing", href: "/pricing" },
    { name: "Guides", href: "/blog" },
    { name: "Devices", href: "/devices" },
    { name: "FAQ", href: "/faq" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#070709]/85 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/60"
          : "bg-transparent"
      }`}
    >
      {!scrolled && <AnnouncementBar />}
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 transition-all duration-300 ${scrolled ? "py-3.5" : "py-5"}`}>
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#d9a441] via-[#f0c978] to-[#f2813b] p-0.5 shadow-lg shadow-[#d9a441]/20 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full bg-[#070709] rounded-[10px] flex items-center justify-center">
                <Tv className="w-5 h-5 text-[#d9a441]" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-display font-extrabold text-xl tracking-tight text-white flex items-center gap-1">
                VELARIS<span className="text-[#d9a441]">STREAM</span>
              </span>
              <span className="text-[10px] font-medium text-white/50 tracking-widest uppercase -mt-1">
                Premium IPTV
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-1 glass-strong px-4 py-1.5 rounded-full border border-white/10">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "text-white bg-white/10 shadow-inner"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  }`}
                >
                  {link.name}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/free-trial"
              className="px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#d9a441] hover:text-white border border-[#d9a441]/30 hover:border-[#d9a441] rounded-xl glass transition-all duration-300 flex items-center gap-1.5"
            >
              <Zap className="w-3.5 h-3.5 text-[#d9a441]" />
              Free Trial
            </Link>
            <a
              href={createWhatsAppLink("subscription", "12 Months Unlimited")}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] font-semibold text-sm hover:shadow-lg hover:shadow-[#d9a441]/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/free-trial"
              className="px-3 py-1.5 text-xs font-semibold text-[#d9a441] border border-[#d9a441]/30 rounded-lg glass"
            >
              Trial
            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl glass text-white hover:text-[#d9a441] transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-strong border-b border-white/10 px-4 pt-4 pb-6 mt-3 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  pathname === link.href
                    ? "bg-[#d9a441]/10 text-[#d9a441] border border-[#d9a441]/20"
                    : "text-white/80 hover:bg-white/5 hover:text-white"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="pt-3 border-t border-white/10 flex flex-col gap-2.5">
            <Link
              href="/free-trial"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full py-3 rounded-xl border border-[#d9a441]/40 text-[#d9a441] font-semibold text-center text-sm glass flex items-center justify-center gap-2"
            >
              <Zap className="w-4 h-4" />
              Request 24h Free Trial
            </Link>
            <a
              href={createWhatsAppLink("subscription", "Instant Subscription")}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d9a441] to-[#f2813b] text-[#070709] font-bold text-center text-sm flex items-center justify-center gap-2"
            >
              <ShieldCheck className="w-4 h-4" />
              Get Subscription on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
