import {
  Bot,
  Globe,
  LayoutDashboard,
  MousePointerClick,
  Puzzle,
  Rocket,
  type LucideIcon,
} from "lucide-react";

export const SERVICES_SECTION = {
  label: "03 / SERVICES",
  title: "How I can help you build.",
};

export const SERVICES: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "Modern Website Development",
    text: "Fast, responsive websites with a polished look, built to represent your brand well on every device.",
    icon: Globe,
  },
  {
    title: "Landing Pages",
    text: "Focused single pages designed to present an offer clearly and guide visitors to take action.",
    icon: MousePointerClick,
  },
  {
    title: "Web Applications",
    text: "Interactive web apps that go beyond static pages, shaped around what your users need to do.",
    icon: Rocket,
  },
  {
    title: "AI-Powered Web Tools",
    text: "Practical tools that bring AI into a simple, easy-to-use web interface.",
    icon: Bot,
  },
  {
    title: "Business Dashboards",
    text: "Clear dashboards that organise information so it is easier to read and act on.",
    icon: LayoutDashboard,
  },
  {
    title: "Digital Solutions",
    text: "Got an idea that doesn't fit a category? Let's talk and figure out the right way to build it.",
    icon: Puzzle,
  },
];