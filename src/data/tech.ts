export type TechItem = {
  name: string;
  duty: string;
  icon: string;
  image: { light: string; dark?: string; width: number; height: number };
  progress: number;
};

export const techStack: TechItem[] = [
  {
    name: "Web Development",
    duty: "HTML5, CSS3, JS, Next.js & Custom Builds",
    icon: "💻",
    image: { light: "/assets/images/section/tech-1.svg", width: 24, height: 28 },
    progress: 90,
  },
  {
    name: "AI & Vibe Coding",
    duty: "Autonomous AI tools & accelerated creation",
    icon: "🤖",
    image: { light: "/assets/images/section/tech-2.svg", width: 24, height: 28 },
    progress: 90,
  },
  {
    name: "WordPress & CMS",
    duty: "Custom theme & plugin customization",
    icon: "🌐",
    image: { light: "/assets/images/section/tech-3.svg", width: 24, height: 28 },
    progress: 90,
  },
  {
    name: "SEO & Indexing",
    duty: "Search Console, On-Page & Speed Growth",
    icon: "📈",
    image: { light: "/assets/images/section/tech-1.svg", width: 24, height: 28 },
    progress: 90,
  },
  {
    name: "Lead Gen & Growth",
    duty: "Conversion funnels & performance marketing",
    icon: "🎯",
    image: { light: "/assets/images/section/tech-2.svg", width: 24, height: 28 },
    progress: 85,
  },
  {
    name: "Social Media & Content",
    duty: "Content strategy & audience growth",
    icon: "📱",
    image: { light: "/assets/images/section/tech-3.svg", width: 24, height: 28 },
    progress: 85,
  },
  {
    name: "Graphic & Visual Design",
    duty: "Brand creative assets & modern visual UI",
    icon: "🎨",
    image: { light: "/assets/images/section/tech-1.svg", width: 24, height: 28 },
    progress: 85,
  },
  {
    name: "Video & AI Avatar Content",
    duty: "Short-form video, reels & AI production",
    icon: "🎬",
    image: { light: "/assets/images/section/tech-2.svg", width: 24, height: 28 },
    progress: 80,
  },
];
