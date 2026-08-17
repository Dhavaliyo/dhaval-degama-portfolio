export type Work = {
  title: string;
  description: string;
  year: string;
  role: string;
  tags: string[];
  image: string;
  logo: string;
};

export const works: Work[] = [
  {
    title: "Growthnology — Digital Growth & Brand System",
    description:
      "Independent digital growth agency platform built for scaling businesses through connected digital capabilities, modern UI design, product systems, and high-conversion strategy.",
    year: "2025",
    role: "Full-Stack Developer & Growth System Architect",
    tags: ["Digital Growth Agency", "Brand Systems", "Next.js UI", "Conversion Engine"],
    image: "/assets/images/section/work-growthnology.png",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Dealnology — YouTube & Digital Assets Marketplace",
    description:
      "Trusted marketplace web application for buying and selling YouTube channels, websites, domain names, and eCommerce stores with secure buyer-seller workflows and custom UI.",
    year: "2024",
    role: "Marketplace Platform Developer",
    tags: ["Digital Marketplace", "E-Commerce", "YouTube Platforms", "Custom Web App"],
    image: "/assets/images/section/work-dealnology.png",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Mariyanology — License & WordPress Growth Hub",
    description:
      "One-click website launcher and license portal for GeneratePress + GenerateBlocks combo, AdSense approval services, and instant digital theme/plugin delivery.",
    year: "2024",
    role: "E-Commerce & License Portal Architect",
    tags: ["WordPress Hub", "GeneratePress", "AdSense Growth", "License Portal"],
    image: "/assets/images/section/work-mariyanology.png",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "Quran Guide — Multi-Lingual Web Platform",
    description:
      "Clean, responsive multi-lingual web application providing all 114 Surahs with Arabic text, Hindi translations, English transliterations, and audio recitations.",
    year: "2024",
    role: "Web Developer & Content Architect",
    tags: ["Multi-Lingual Web App", "Hindi & Arabic UI", "Audio Player", "Speed Optimized"],
    image: "/assets/images/section/work-quranguide.png",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "LumaPush — Next-Gen Web Push Platform",
    description:
      "Web push notification and drip campaign automation platform designed to turn site visitors into automated recurring revenue with 99.98% delivery rate.",
    year: "2025",
    role: "SaaS UI & Conversion Engineer",
    tags: ["SaaS Platform", "Web Push Automation", "Revenue Engine", "High-Scale UI"],
    image: "/assets/images/section/work-lumapush.png",
    logo: "/assets/images/logo/logo-2.svg",
  },
];
