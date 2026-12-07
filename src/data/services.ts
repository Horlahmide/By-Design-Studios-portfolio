export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
}

export const services: ServiceItem[] = [
  {
    id: "service-01",
    number: "01",
    title: "YouTube Vlog Editing & Creative Direction",
    description:
      "Intentional storytelling, pacing, and clean personality-driven edits.",
  },
  {
    id: "service-02",
    number: "02",
    title: "Short-Form Video Editing",
    description:
      "High-retention 9:16 cuts for Reels, TikTok, and YouTube Shorts.",
  },
  {
    id: "service-03",
    number: "03",
    title: "Talking Head & Podcast Editing",
    description:
      "Crisp dialogue polish, multi-cam sync, and seamless B-roll pacing.",
  },
  {
    id: "service-04",
    number: "04",
    title: "Thumbnail Design & Packaging",
    description:
      "Scroll-stopping thumbnails and custom openers built to earn the click.",
  },
];
