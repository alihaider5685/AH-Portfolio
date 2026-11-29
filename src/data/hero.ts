import {
  LayoutDashboard,
  PenTool,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

export const HERO = {
  eyebrow: "AI-Powered Web Developer · Pakistan",
  headline: [
    { text: "Ideas" },
    { text: "into" },
    { text: "digital", gradient: true },
    { text: "experiences.", gradient: true },
  ],
  intro:
    "I build modern websites, AI-powered tools and digital experiences that turn ideas into reality.",
  primaryCta: { label: "View Services", href: "#services" },
  secondaryCta: { label: "Contact Me", href: "#contact" },
};

export const PHOTO = {
  src: "/images/ali.png",
  alt: "Portrait of Ali Haider",
  // true = background removed (transparent PNG), false = normal photo
  cutout: true,
};

export const HERO_CHIPS: {
  label: string;
  icon: LucideIcon;
  position: string;
  duration: number;
}[] = [
  {
    label: "AI Development",
    icon: Sparkles,
    position: "top-[10%] -left-3 md:-left-10",
    duration: 5,
  },
  {
    label: "Web Apps",
    icon: LayoutDashboard,
    position: "top-[44%] -right-3 md:-right-10",
    duration: 6,
  },
  {
    label: "UI / UX",
    icon: PenTool,
    position: "bottom-[10%] -left-1 md:-left-6",
    duration: 5.5,
  },
];