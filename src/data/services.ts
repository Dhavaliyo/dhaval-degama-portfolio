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
    id: "service-web-ai",
    title: "🌐 Web Development & AI",
    description:
      "Full-stack custom website development, AI-powered creation, 3D interactive experiences, landing pages, WordPress development, and high-conversion UI/UX web designs.",
    tags: [
      "Custom Web Dev",
      "AI-Powered Sites",
      "Vibe Coding",
      "3D Web Experiences",
      "High-Impact Landing Pages",
      "WordPress Customization",
      "Responsive UI/UX",
    ],
    images: ["/assets/images/section/service-1.jpg", "/assets/images/section/service-2.jpg"],
    expanded: true,
  },
  {
    id: "service-seo-growth",
    title: "📈 SEO & Digital Growth",
    description:
      "Data-backed search engine optimization, Google Search Console indexing, content structure optimization, lead generation funnels, and site speed conversion optimization.",
    tags: [
      "SEO Strategy",
      "Google Indexing",
      "Search Console",
      "Lead Generation",
      "Conversion Optimization",
      "AdSense Readiness",
    ],
    images: ["/assets/images/section/service-3.jpg", "/assets/images/section/service-4.jpg"],
    expanded: false,
  },
  {
    id: "service-creative-design",
    title: "🎨 Creative & Design",
    description:
      "Premium visual aesthetics, graphic design, brand creatives, social media visuals, creative direction, and AI-assisted visual asset production.",
    tags: [
      "Graphic Design",
      "Premium Visuals",
      "Brand Creatives",
      "Creative Direction",
      "Visual Identity",
      "AI Creative Production",
    ],
    images: ["/assets/images/section/service-5.jpg", "/assets/images/section/service-6.jpg"],
    expanded: false,
  },
  {
    id: "service-social-content",
    title: "📱 Social Media & Content",
    description:
      "Strategic social media management, targeted content creation, engaging short-form video content, visual brand assets, and organic audience growth strategies.",
    tags: [
      "Social Media Management",
      "Growth Strategy",
      "Content Creation",
      "Short-Form Video",
      "Visual Content",
      "Audience Growth",
    ],
    images: ["/assets/images/section/service-1.jpg", "/assets/images/section/service-3.jpg"],
    expanded: false,
  },
  {
    id: "service-video-ai",
    title: "🎬 Video & AI Content",
    description:
      "End-to-end video creation, AI video production, high-tech AI visuals, creative video concepts, AI avatars, and social media video production.",
    tags: [
      "Video Creation",
      "AI Video Production",
      "AI Visuals",
      "Creative Concepts",
      "AI Avatars",
      "Social Reels & Clips",
    ],
    images: ["/assets/images/section/service-2.jpg", "/assets/images/section/service-5.jpg"],
    expanded: false,
  },
  {
    id: "service-ai-automation",
    title: "⚡ AI & Workflow Automation",
    description:
      "Leveraging AI as a practical creative & tech partner to accelerate web development, vibe coding, 3D models, graphics, research, and workflow automation.",
    tags: [
      "Vibe Coding",
      "Workflow Automation",
      "AI Development Partner",
      "Speed Acceleration",
      "Human + AI Synergy",
    ],
    images: ["/assets/images/section/service-4.jpg", "/assets/images/section/service-6.jpg"],
    expanded: false,
  },
];
