import { SITE_CONFIG } from "./config";

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: "General" | "Installation" | "Subscriptions" | "Troubleshooting";
}

export interface DeviceInfo {
  name: string;
  icon: string;
  description: string;
  popularApps: string[];
}

export const FEATURES_DATA: Feature[] = [
  {
    icon: "Tv",
    title: "High-Bitrate 4K Stream Delivery",
    description: "Unlike standard providers, we prioritize raw stream quality with high bitrate 4K and 1080p HEVC encoding, ensuring a cinematic experience on large OLED & QLED screens without the usual compression artifacts.",
  },
  {
    icon: "Film",
    title: "Curated VOD Cinema Library",
    description: "Our library isn't just large; it's managed. Every movie and series in our 100,000+ vault is categorized with correct metadata, multi-language subtitles, and dual-audio options for a professional on-demand experience.",
  },
  {
    icon: "Trophy",
    title: "The Ultimate Sports Pass",
    description: "Built for North American fans. Full coverage of NFL Sunday Ticket, NBA League Pass, MLB.TV, and NHL Center Ice, plus exclusive access to every PPV UFC fight and international soccer in 60fps fluidity.",
  },
  {
    icon: "Zap",
    title: "Tier-1 Server Infrastructure",
    description: "We utilize localized server clusters in NY, LA, and Toronto to minimize latency. Our proprietary Anti-Freeze 9.2 technology actively reroutes traffic to bypass ISP throttling and prevent buffering during peak events.",
  },
  {
    icon: "Laptop",
    title: "Native App Integration",
    description: "We don't just provide a link. We support native integration with premium players like TiviMate, IBO Pro, and XCIPTV, optimized specifically for Firestick 4K Max and Nvidia Shield performance.",
  },
  {
    icon: "Headphones",
    title: "Expert Human Support",
    description: "Skip the bots. Our support team consists of real streaming technicians based in North America, ready to help you with network configuration, M3U management, and app setup 24 hours a day.",
  },
];

export const CATEGORIES_DATA = [
  {
    name: "Live US & UK TV",
    count: "6,500+ Channels",
    description: "Local networks, news, cable entertainment, and major networks in pristine 1080p & 4K.",
    tag: "LIVE NOW",
    image: "/categories/live-tv.jpg",
  },
  {
    name: "Live Sports & PPV",
    count: "3,800+ Events",
    description: "Sunday football passes, combat sports, racing, soccer tournaments, and exclusive PPV access.",
    tag: "4K / 60FPS",
    image: "/categories/sports.jpg",
  },
  {
    name: "Movies Vault (VOD)",
    count: "65,000+ Titles",
    description: "Latest Hollywood releases, classics, 4K HDR cinema releases updated every single week.",
    tag: "4K HDR",
    image: "/categories/movies.jpg",
  },
  {
    name: "Series & Binge Boxsets",
    count: "35,000+ Shows",
    description: "Complete series seasons from top streaming providers with full subtitles and episode lists.",
    tag: "UPDATED DAILY",
    image: "/categories/series.jpg",
  },
  {
    name: "Kids & Family",
    count: "1,200+ Channels",
    description: "Cartoons, educational shows, safe kids channels, and animated feature films for all ages.",
    tag: "FAMILY SAFE",
    image: "/categories/kids.jpg",
  },
  {
    name: "International Networks",
    count: "8,000+ Channels",
    description: "Spanish, French, Arabic, German, Italian, Latino, and global channels with full regional EPG.",
    tag: "GLOBAL ACCESS",
    image: "/categories/international.jpg",
  },
];

export const DEVICES_DATA: DeviceInfo[] = [
  {
    name: "Amazon Firestick / Fire TV",
    icon: "Flame",
    description: "The most popular platform. Easy 2-minute setup using Downloader or IPTV Smarters Pro.",
    popularApps: ["IPTV Smarters Pro", "TiviMate", "XCIPTV", "IBO Player"],
  },
  {
    name: "Samsung & LG Smart TVs",
    icon: "Tv2",
    description: "Direct installation via your TV's built-in app store without external hardware.",
    popularApps: ["Smart IPTV", "IBO Player Pro", "Nanomid", "SS IPTV"],
  },
  {
    name: "Android Devices & TV Boxes",
    icon: "Smartphone",
    description: "Full compatibility with Nvidia Shield, Android Box, smartphones, and Android Tablets.",
    popularApps: ["TiviMate Premium", "IPTV Smarters", "Sparkle TV", "OTT Navigator"],
  },
  {
    name: "Apple iOS & Apple TV",
    icon: "Apple",
    description: "Crisp 4K playback on Apple TV 4K, iPhone, and iPad with background sync support.",
    popularApps: ["GSE Smart IPTV", "IPTV Smarters Lite", "IptvX", "Smarters Player Lite"],
  },
  {
    name: "Windows & Mac Computers",
    icon: "Monitor",
    description: "Stream directly in your browser or through desktop player applications with full EPG.",
    popularApps: ["VLC Media Player", "IPTV Smarters Desktop", "Web Player"],
  },
  {
    name: "MAG & Enigma Receivers",
    icon: "HardDrive",
    description: "Full portal MAC address binding support for traditional IPTV set-top boxes.",
    popularApps: ["Stalker Portal", "Ministra", "Enigma2 Script"],
  },
];

export const FAQ_DATA: FAQItem[] = [
  {
    category: "General",
    question: "What is VelarisStream?",
    answer: `${SITE_CONFIG.name} is a high-grade IPTV streaming service providing access to live television channels, sports broadcasts, and an extensive VOD library over any standard high-speed internet connection without satellite dishes or long-term cable contracts.`,
  },
  {
    category: "General",
    question: "How fast is the setup after purchase?",
    answer: "Instantaneous to less than 10 minutes. As soon as your order or free trial request is processed, our automated team sends your M3U playlist link, Xtream Codes credentials, and step-by-step setup guide straight to your WhatsApp or Email.",
  },
  {
    category: "Subscriptions",
    question: "Can I test the service before subscribing?",
    answer: "Yes! We offer a 100% free 24-hour trial with zero credit card required. Simply click 'Get Free Trial', select your streaming device, and our team will issue your temporary login details.",
  },
  {
    category: "Subscriptions",
    question: "Are there any contracts or hidden renewal fees?",
    answer: "No contracts whatsoever. All subscription plans are pay-as-you-go. You choose whether to renew at the end of your billing cycle.",
  },
  {
    category: "Installation",
    question: "Which internet speed do I need for smooth 4K streaming?",
    answer: "We recommend at least 15 Mbps for Full HD 1080p channels and 25-30 Mbps for uncompressed 4K HDR streams. Connection via 5GHz Wi-Fi or Ethernet cable yields the best results.",
  },
  {
    category: "Installation",
    question: "Can I use my subscription on multiple devices?",
    answer: "Each standard plan supports 1 active connection at a time. If you require multi-room or simultaneous multi-device streams, contact our WhatsApp support for custom multi-connection add-ons.",
  },
  {
    category: "Troubleshooting",
    question: "What should I do if a channel buffers?",
    answer: "Buffering is usually caused by temporary Wi-Fi interference or ISP throttling. Restarting your router, using a wired Ethernet connection, or switching your stream format in the app usually resolves it immediately. Our support team is available 24/7 if you need assistance.",
  },
  {
    category: "Subscriptions",
    question: "What payment methods do you accept?",
    answer: "We support major credit/debit cards, PayPal, Crypto (Bitcoin/USDT), and secure digital payments depending on your region. Detailed options are provided upon order confirmation.",
  },
];

export const STEPS_DATA = [
  {
    number: "01",
    title: "Select Your Plan or Free Trial",
    description: "Choose between our 24-hour free trial or select a 1, 3, or 12-month package that fits your needs.",
  },
  {
    number: "02",
    title: "Receive Credentials Instantly",
    description: "Get your Xtream Codes, M3U URL, and personalized activation parameters via WhatsApp or Email within minutes.",
  },
  {
    number: "03",
    title: "Install App on Your Device",
    description: "Download IPTV Smarters, TiviMate, or IBO Player on your Firestick, Smart TV, or mobile device using our simple setup guide.",
  },
  {
    number: "04",
    title: "Start Streaming Ultra HD Content",
    description: "Log in and immediately enjoy 20,000+ live TV channels, sports, and movies in crisp 4K quality.",
  },
];
