export type Award = {
  name: string;
  publisher: string;
  year: number;
  image: string;
};

export const awards: Award[] = [
  { name: "50+ Websites Customization", publisher: "Full Stack Execution", year: 2025, image: "/assets/images/section/award-1.jpg" },
  { name: "Google Indexing & Search Console", publisher: "SEO Mastery", year: 2024, image: "/assets/images/section/award-2.jpg" },
  { name: "AdSense Readiness & Speed Optimization", publisher: "Website Growth", year: 2024, image: "/assets/images/section/award-3.jpg" },
  { name: "Lead Generation & Conversion Funnels", publisher: "Digital Marketing", year: 2024, image: "/assets/images/section/award-4.jpg" },
  { name: "AI Avatar & Video Production", publisher: "Creative AI Workflow", year: 2024, image: "/assets/images/section/award-5.jpg" },
];
