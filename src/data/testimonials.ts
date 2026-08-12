export type Testimonial = {
  text: string;
  authorName: string;
  authorRole: string;
  image: string;
};

export const testimonials: Testimonial[] = [
  {
    text: "Working with Dhaval was an incredible experience. He doesn't just build a website — he took charge from initial design and AI development to SEO indexing and lead generation.",
    authorName: "Digital Growth Client",
    authorRole: "Founder, E-Commerce Brand",
    image: "/assets/images/section/tes-1.jpg",
  },
  {
    text: "Dhaval combined web design, short-form video content, and Google Search Console optimization to bring our brand to life with remarkable speed and quality.",
    authorName: "Startup Partner",
    authorRole: "Marketing Director",
    image: "/assets/images/section/tes-2.jpg",
  },
  {
    text: "Dhaval's AI-assisted workflow and 3D web interactive design gave us a visually stunning site that instantly stands out and converts visitors into leads.",
    authorName: "Creative Business Owner",
    authorRole: "Product Lead",
    image: "/assets/images/section/tes-3.jpg",
  },
];
