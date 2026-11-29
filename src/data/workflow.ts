import {
  Hammer,
  Lightbulb,
  PenTool,
  Rocket,
  Sparkles,
  Map,
  type LucideIcon,
} from "lucide-react";

export const WORKFLOW_SECTION = {
  label: "04 / PROCESS",
  title: "From first idea to launch.",
};

export const WORKFLOW: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Understand the idea",
    text: "We talk through what you want to build, who it is for and what it needs to achieve.",
    icon: Lightbulb,
  },
  {
    title: "Plan",
    text: "I map out the pages, features and structure so the build has a clear direction.",
    icon: Map,
  },
  {
    title: "Design",
    text: "I shape the look and feel: layout, typography, colour and motion that fit your brand.",
    icon: PenTool,
  },
  {
    title: "Build",
    text: "The design becomes a working website or app, using AI-assisted development to move quickly.",
    icon: Hammer,
  },
  {
    title: "Refine",
    text: "I test it across devices, polish the details and fix whatever does not feel right.",
    icon: Sparkles,
  },
  {
    title: "Launch",
    text: "Your project goes live on the web, ready for people to visit and use.",
    icon: Rocket,
  },
];