export type Service = {
  id: string;
  title: string;
  description: string;
  tags: string[];
  images: string[];
  expanded: boolean,
};

export const services: Service[] = [
  {
    id: "service-web-dev",
    title: "🌐 Web Development",
    description: "Modern responsive websites and custom web experiences.",
    tags: ["Custom Web Dev", "Next.js", "HTML5/CSS3", "Responsive Design", "Modern UI/UX"],
    images: ["/assets/images/section/work-growthnology.png", "/assets/images/section/work-joblaya.png"],
    expanded: true,
  },
  {
    id: "service-ai-vibe",
    title: "🤖 AI & Vibe Coding",
    description: "AI-assisted development, automation and modern digital workflows.",
    tags: ["AI Workflows", "Vibe Coding", "Automation", "Autonomous Tools", "Accelerated Build"],
    images: ["/assets/images/section/work-lumapush.png", "/assets/images/section/work-dealnology.png"],
    expanded: false,
  },
  {
    id: "service-wordpress",
    title: "⚡ WordPress Development",
    description: "WordPress customization, performance optimization and complete website management.",
    tags: ["WordPress Customization", "GeneratePress", "Plugin Dev", "Theme Customization", "Site Management"],
    images: ["/assets/images/section/work-mariyanology.png", "/assets/images/section/work-growthnology.png"],
    expanded: false,
  },
  {
    id: "service-seo",
    title: "📈 SEO & Website Optimization",
    description: "On-page SEO, indexing, technical optimization and search visibility improvements.",
    tags: ["On-Page SEO", "Google Indexing", "Search Console", "Core Web Vitals", "Speed Optimization"],
    images: ["/assets/images/section/work-growthnology.png", "/assets/images/section/work-joblaya.png"],
    expanded: false,
  },
  {
    id: "service-growth",
    title: "🚀 Digital Growth",
    description: "Digital strategy, content systems, lead generation and growth-focused execution.",
    tags: ["Digital Strategy", "Growth Systems", "Lead Funnels", "Conversion Strategy"],
    images: ["/assets/images/section/work-dealnology.png", "/assets/images/section/work-lumapush.png"],
    expanded: false,
  },
  {
    id: "service-content",
    title: "✍️ Content Creation",
    description: "SEO content, social content, creative assets and digital publishing.",
    tags: ["SEO Content", "Social Content", "Digital Publishing", "Copywriting", "Creative Assets"],
    images: ["/assets/images/section/work-quranguide.png", "/assets/images/section/work-mariyanology.png"],
    expanded: false,
  },
  {
    id: "service-design",
    title: "🎨 Graphic Design",
    description: "Modern visual assets, social creatives and digital branding materials.",
    tags: ["Visual Assets", "Social Creatives", "Digital Branding", "Graphic Design"],
    images: ["/assets/images/section/work-dealnology.png", "/assets/images/section/work-joblaya.png"],
    expanded: false,
  },
  {
    id: "service-video",
    title: "🎬 Video Creation",
    description: "Short-form content, AI video workflows and social media video production.",
    tags: ["Short-Form Video", "AI Video Production", "Social Reels", "Video Content"],
    images: ["/assets/images/section/work-lumapush.png", "/assets/images/section/work-quranguide.png"],
    expanded: false,
  },
  {
    id: "service-leadgen",
    title: "🎯 Lead Generation",
    description: "Landing pages, conversion-focused experiences and digital lead systems.",
    tags: ["Landing Pages", "Conversion Engines", "Lead Systems", "Digital Funnels"],
    images: ["/assets/images/section/work-joblaya.png", "/assets/images/section/work-growthnology.png"],
    expanded: false,
  },
  {
    id: "service-3d-interactive",
    title: "✨ 3D & Interactive Web",
    description: "Interactive websites and immersive web experiences.",
    tags: ["3D Web", "Interactive Experiences", "Immersive Web", "Animations"],
    images: ["/assets/images/section/work-growthnology.png", "/assets/images/section/work-lumapush.png"],
    expanded: false,
  },
];
