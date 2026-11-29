import {
  Bot,
  Boxes,
  Cloud,
  Code,
  Globe,
  LayoutDashboard,
  PenTool,
  Puzzle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const SKILLS_SECTION = {
  label: "02 / SKILLS",
  title: "What I bring to every project.",
};

export const SKILLS: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "AI-Assisted Development",
    text: "Using AI as a creative partner to build faster and explore more ideas.",
    icon: Sparkles,
  },
  {
    title: "Website Development",
    text: "Turning ideas into modern, responsive websites that work on every device.",
    icon: Globe,
  },
  {
    title: "Frontend Development",
    text: "Building clean, interactive interfaces that feel smooth to use.",
    icon: Code,
  },
  {
    title: "UI / UX",
    text: "Designing layouts and flows that look good and are easy to understand.",
    icon: PenTool,
  },
  {
    title: "AI Tools",
    text: "Creating tools that put AI to practical use for real tasks.",
    icon: Bot,
  },
  {
    title: "Web Apps",
    text: "Building interactive applications, not just static pages.",
    icon: LayoutDashboard,
  },
  {
    title: "Problem Solving",
    text: "Breaking down a challenge and finding a clear, workable solution.",
    icon: Puzzle,
  },
  {
    title: "Deployment",
    text: "Taking a project from my computer to a live website people can visit.",
    icon: Cloud,
  },
  {
    title: "Digital Product Building",
    text: "Shaping an idea into a complete product, from concept to launch.",
    icon: Boxes,
  },
];

// Marquee mein sirf upar wali skills ke naam chalte hain
export const MARQUEE_ROW_1 = [
  "AI-Assisted Development",
  "Website Development",
  "Frontend Development",
  "UI / UX",
  "AI Tools",
];
export const MARQUEE_ROW_2 = [
  "Web Apps",
  "Problem Solving",
  "Deployment",
  "Digital Product Building",
  "Vibe Coding",
];