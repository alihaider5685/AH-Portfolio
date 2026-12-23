import { CheckCircle2, Gauge, MessagesSquare, type LucideIcon } from "lucide-react";

export const ABOUT = {
  label: "01 / ABOUT",
  title: "Your idea, built properly and delivered faster.",
  story:
    "I'm Ali Haider, an independent web developer from Pakistan. If you have an idea for a website, web app or digital tool, I take it from the first conversation to a live launch. I openly use AI-assisted development, which means you see a working version sooner, while I stay responsible for the design, the quality and every detail.",
  facts: ["Independent developer", "Based in Pakistan", "AI-assisted, faster delivery"],
};

export const APPROACH: {
  title: string;
  text: string;
  icon: LucideIcon;
}[] = [
  {
    title: "A clear conversation",
    text: "You explain the idea in your own words. I ask the right questions and tell you plainly what is needed to build it.",
    icon: MessagesSquare,
  },
  {
    title: "Faster results",
    text: "AI-assisted development speeds up the build, so you see real progress early instead of waiting on a long timeline.",
    icon: Gauge,
  },
  {
    title: "A finished, live product",
    text: "I polish the details, test it on different devices and launch it, so you get something ready for real visitors.",
    icon: CheckCircle2,
  },
];