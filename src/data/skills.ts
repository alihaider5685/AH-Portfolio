import {
  Atom,
  Bot,
  Cloud,
  Code,
  FileCode,
  GitBranch,
  Layers,
  Orbit,
  Sparkles,
  Terminal,
  Wind,
  type LucideIcon,
} from "lucide-react";

export const SKILLS_SECTION = {
  label: "02 / SKILLS",
  title: "The tools I build with.",
};

type Tool = { name: string; icon: LucideIcon };

export const SKILL_GROUPS: {
  title: string;
  text: string;
  tools: Tool[];
}[] = [
  {
    title: "Frontend",
    text: "Modern tools that make your site fast, responsive and smooth to use.",
    tools: [
      { name: "React", icon: Atom },
      { name: "Next.js", icon: Layers },
      { name: "TypeScript", icon: FileCode },
      { name: "Tailwind CSS", icon: Wind },
      { name: "Framer Motion", icon: Orbit },
    ],
  },
  {
    title: "Workflow & Deployment",
    text: "Organised, tracked work that goes live on the web when it is ready.",
    tools: [
      { name: "VS Code", icon: Terminal },
      { name: "Git", icon: GitBranch },
      { name: "GitHub", icon: Code },
      { name: "Vercel", icon: Cloud },
    ],
  },
  {
    title: "Faster Delivery with AI",
    text: "AI helps me move quicker, so you get working results sooner.",
    tools: [
      { name: "AI-Assisted Development", icon: Sparkles },
      { name: "Fast Prototyping", icon: Bot },
    ],
  },
];

export const MARQUEE_ROW_1 = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Framer Motion",
];
export const MARQUEE_ROW_2 = [
  "VS Code",
  "Git",
  "GitHub",
  "Vercel",
  "AI-Assisted Development",
];