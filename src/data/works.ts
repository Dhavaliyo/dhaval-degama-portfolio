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
    title: "3D Interactive AI Web Platform",
    description:
      "Next-generation 3D interactive web ecosystem built with AI vibe coding, real-time animation, custom UI/UX, and growth conversion funnels.",
    year: "2025",
    role: "Full Stack Digital Creator & AI Specialist",
    tags: ["3D Web", "AI Vibe Coding", "Custom UI/UX", "Next.js"],
    image: "/assets/images/section/work-ai-3d.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "SEO Search Console & Growth Engine",
    description:
      "Data-backed search engine optimization, Google Search Console indexing, high-ranking content structure, and AdSense readiness.",
    year: "2024",
    role: "SEO & Growth Specialist",
    tags: ["SEO Strategy", "Google Indexing", "Search Console", "Lead Gen"],
    image: "/assets/images/section/work-seo-growth.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "AI Video Production & Avatar Suite",
    description:
      "Short-form video creation, AI video rendering, AI avatar content production, and social media viral reels strategy.",
    year: "2024",
    role: "AI Video & Content Strategist",
    tags: ["AI Video", "AI Avatars", "Reels Production", "Short-Form"],
    image: "/assets/images/section/work-ai-video.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
  {
    title: "WordPress Custom High-Speed Platform",
    description:
      "Custom WordPress development, speed optimization, landing pages, and lead generation funnels for scalable business growth.",
    year: "2024",
    role: "Web Developer",
    tags: ["WordPress", "Custom Themes", "Speed Optimization", "AdSense"],
    image: "/assets/images/section/work-3.jpg",
    logo: "/assets/images/logo/logo-2.svg",
  },
];
