export type TimelineItem = {
  period: string;
  role: string;
  description: string;
  icon: { light: string; dark?: string; width: number; height: number };
};

export const educationItems: TimelineItem[] = [
  {
    period: "2024 - Present",
    role: "Full Stack Digital Creator & AI Specialist",
    description:
      "Combining AI + human creativity + code to engineer 3D interactive web experiences, AI-assisted vibe coding builds, SEO growth funnels, and automated lead generation systems.",
    icon: { light: "/assets/images/logo/logo-3.svg", dark: "/assets/images/logo/logo-4.svg", width: 32, height: 32 },
  },
  {
    period: "2023 - 2024",
    role: "Web Developer & SEO Growth Specialist",
    description:
      "Delivering custom web & WordPress development, Google Search Console indexing, site speed optimization, AdSense readiness, and multi-channel lead generation.",
    icon: { light: "/assets/images/item/edu-2.svg", dark: "/assets/images/item/edu-2_dark.svg", width: 29, height: 32 },
  },
  {
    period: "2022 - 2023",
    role: "Creative & Video Content Strategist",
    description:
      "Creating high-impact graphic design, short-form reels/video production, AI avatars, social media growth campaigns, and cohesive brand identities for diverse niches.",
    icon: { light: "/assets/images/item/edu-3.svg", dark: "/assets/images/item/edu-3_dark.svg", width: 120, height: 32 },
  },
];
