import { Lightbulb, Rocket, Wand2, type LucideIcon } from "lucide-react";

export const ABOUT = {
  label: "01 / ABOUT",
  title: "Building with ideas, AI and a lot of curiosity.",
  // TODO: apni asli kahani yahan likhein (kab shuru kiya, kya pasand hai)
  story:
    "I'm Ali Haider, an independent web developer from Pakistan. I use AI-assisted development and vibe coding to turn ideas into real websites, web apps and digital tools. I care about how things look, how they feel to use, and whether they actually solve a problem for the person using them.",
  facts: ["Independent developer", "Based in Pakistan", "AI-assisted development"],
};

export const APPROACH: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Idea first",
    text: "I start by understanding what you want to build and who it is for, before any code is written.",
    icon: Lightbulb,
  },
  {
    title: "Built with AI",
    text: "AI-assisted development lets me move fast and explore more options, with my own judgment guiding every decision.",
    icon: Wand2,
  },
  {
    title: "Refine and launch",
    text: "I polish the details, test on real devices and ship something I'm happy to put my name on.",
    icon: Rocket,
  },
];