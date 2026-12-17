"use client";

import { createWhatsAppLink } from "@/lib/config";
import { MessageCircle, Zap, ShieldCheck } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

export default function WhatsAppFloat() {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Montrer le bouton après 2 secondes pour ne pas surcharger l'utilisateur
    const timer = setTimeout(() => setIsVisible(true), 2000);
    // Montrer un message d'aide après 5 secondes
    const tooltipTimer = setTimeout(() => setShowTooltip(true), 5000);

    return () => {
      clearTimeout(timer);
      clearTimeout(tooltipTimer);
    };
  }, []);

  const subLink = createWhatsAppLink("subscription", "Premium Plan Request");

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-3">
          {/* Message d'aide (Tooltip) */}
          <AnimatePresence>
            {showTooltip && (
              <motion.div
                initial={{ opacity: 0, x: 20, scale: 0.8 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 20, scale: 0.8 }}
                className="bg-white text-black p-3 rounded-2xl shadow-2xl text-xs font-bold border-l-4 border-[#d9a441] max-w-[200px] mb-2"
              >
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Online Support</span>
                </div>
                Ready to stream in 4K? Ask for your activation!
                <button
                  onClick={() => setShowTooltip(false)}
                  className="absolute -top-2 -right-2 bg-black text-white w-5 h-5 rounded-full flex items-center justify-center text-[10px]"
                >
                  ×
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Bouton Principal */}
          <motion.a
            href={subLink}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="group relative flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-[#d9a441] to-[#f2813b] shadow-[0_8px_30px_rgb(217,164,65,0.4)] transition-all"
          >
            <div className="absolute inset-0 rounded-full animate-ping bg-[#d9a441]/20 group-hover:hidden" />
            <MessageCircle className="w-8 h-8 text-black fill-black" />

            {/* Badge de sécurité */}
            <div className="absolute -top-1 -left-1 bg-[#070709] border border-[#d9a441]/30 p-1 rounded-full shadow-lg">
              <ShieldCheck className="w-3.5 h-3.5 text-[#d9a441]" />
            </div>
          </motion.a>
        </div>
      )}
    </AnimatePresence>
  );
}
