import { images } from "@/lib/images";

export const assets = {
  authorPortrait: images.authorPortrait,
  authorSmile: images.authorSmile,
  authorTeatime: images.authorTeatime,
  bookCover: images.bookCover,
  fullCover: images.fullCover,
  rosemark: images.rosemark,
};

export const themes = [
  {
    number: "01",
    title: "Childhood & Family",
    shortTitle: "Roots",
    description:
      "Growing up in Napa Valley, surrounded by Mexican American traditions, family values, and memories that endured.",
  },
  {
    number: "02",
    title: "Love & Relationships",
    shortTitle: "Love",
    description:
      "The joys of falling in love, the challenges of marriage and raising a family, and the people who left their mark.",
  },
  {
    number: "03",
    title: "War & Its Impact",
    shortTitle: "Impact",
    description:
      "The difficult realities of prejudice and the effects of war—struggles that can touch even the closest families.",
  },
  {
    number: "04",
    title: "Adventures & Memories",
    shortTitle: "Memories",
    description:
      "The moments that changed a life: some joyful, some painful, and each one an essential part of the story.",
  },
  {
    number: "05",
    title: "Strength & Resilience",
    shortTitle: "Forward",
    description:
      "Motherhood, relationships, addiction, and loss—and the strength found in continuing to move forward.",
  },
] as const;

export const mainNavigation = [
  { label: "Home", to: "/" },
  { label: "About the Author", to: "/about" },
  { label: "The Book", to: "/book" },
  { label: "Stories", to: "/stories" },
  { label: "Excerpts", to: "/excerpts" },
  { label: "Gallery", to: "/gallery" },
  { label: "Contact", to: "/contact" },
] as const;

export type SitePath = (typeof mainNavigation)[number]["to"];
