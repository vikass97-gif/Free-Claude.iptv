export const SITE_CONFIG = {
  name: "VelarisStream",
  tagline: "Ultra HD Premium Live TV & Streaming Service",
  description: "Experience 20,000+ live TV channels and 100,000+ movies & TV shows in stunning 4K and FHD quality. Built for seamless streaming across Smart TVs, Firestick, Android, iOS & more.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://velarisstream.com",
  contact: {
    whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15550192834",
    whatsappFormatted: process.env.NEXT_PUBLIC_WHATSAPP_FORMATTED || "+1 (555) 019-2834",
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@velarisstream.com",
    address: "United States",
    supportHours: "24/7 Customer Support",
  },
  socials: {
    whatsapp: `https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "15550192834"}`,
    telegram: "https://t.me/velarisstream",
    email: `mailto:${process.env.NEXT_PUBLIC_SUPPORT_EMAIL || "support@velarisstream.com"}`,
  },
};

export interface Plan {
  id: string;
  name: string;
  duration: string;
  price: number;
  originalPrice?: number;
  periodText: string;
  badge?: string;
  popular?: boolean;
  connections: number;
  features: string[];
  savings?: string;
}

export const PRICING_PLANS: Plan[] = [
  {
    id: "trial-24h",
    name: "24-Hour Free Trial",
    duration: "24 Hours",
    price: 0,
    periodText: "Free Test",
    badge: "Risk Free",
    connections: 1,
    features: [
      "Access to all 20,000+ Channels",
      "100,000+ VOD Movies & Series",
      "Full 4K & FHD Stream Quality",
      "Anti-Freeze Tech 9.2",
      "All Premium Sports Pass",
      "Instant Setup Instructions",
    ],
  },
  {
    id: "monthly",
    name: "1 Month Premium",
    duration: "1 Month",
    price: 14.99,
    originalPrice: 19.99,
    periodText: "per month",
    connections: 1,
    savings: "Save 25%",
    features: [
      "20,000+ Live HD/4K Channels",
      "100,000+ VOD Movies & Shows",
      "EPG TV Guide Included",
      "All Major US & Int'l Sports",
      "Catch-Up & 7-Day Replay",
      "99.9% Uptime Guarantee",
      "24/7 VIP Customer Support",
    ],
  },
  {
    id: "quarterly",
    name: "3 Months Pass",
    duration: "3 Months",
    price: 34.99,
    originalPrice: 49.99,
    periodText: "for 3 months",
    savings: "Save 30%",
    connections: 1,
    features: [
      "20,000+ Live HD/4K Channels",
      "100,000+ VOD Movies & Shows",
      "EPG TV Guide Included",
      "All Major US & Int'l Sports",
      "Catch-Up & 7-Day Replay",
      "Free Playlist Updates",
      "Priority Customer Support",
    ],
  },
  {
    id: "annual",
    name: "12 Months Unlimited",
    duration: "12 Months",
    price: 79.99,
    originalPrice: 149.99,
    periodText: "per year",
    badge: "MOST POPULAR",
    popular: true,
    savings: "Save 50%",
    connections: 1,
    features: [
      "20,000+ Live HD/4K Channels",
      "100,000+ VOD Movies & Shows",
      "Full EPG & Adult Channels (Optional)",
      "All Pay-Per-View & Live Events",
      "Anti-Buffering Server Cluster",
      "Free Device Switching",
      "VIP Fast-Track Support",
      "Best Value per Month ($6.66/mo)",
    ],
  },
];

export const DEVICE_TYPES = [
  { id: "firestick", name: "Amazon Fire TV / Firestick" },
  { id: "smart-tv", name: "Samsung / LG / Android Smart TV" },
  { id: "android", name: "Android Phone / Tablet / Box" },
  { id: "apple", name: "iPhone / iPad / Apple TV" },
  { id: "windows-mac", name: "Windows PC / Mac Computer" },
  { id: "mag-enigma", name: "MAG Device / Formuler / Enigma" },
  { id: "other", name: "Other Supported Device" },
];

export function createWhatsAppLink(type: "trial" | "subscription", planName?: string, deviceName?: string): string {
  let message = "";
  if (type === "trial") {
    message = `Hello VelarisStream Support, I would like to request a 24-Hour Free Trial.\n\n- Device: ${deviceName || "Not specified"}\n- Country: United States\n\nPlease send me setup instructions!`;
  } else {
    message = `Hello VelarisStream Support, I want to subscribe to the ${planName || "VelarisStream Subscription"}.\n\n- Plan: ${planName || "Custom"}\n- Device: ${deviceName || "Standard"}\n\nPlease help me complete my activation.`;
  }

  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encoded}`;
}
