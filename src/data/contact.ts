import {
  Briefcase,
  Code,
  Mail,
  MessageCircle,
  type LucideIcon,
} from "lucide-react";

export const CONTACT_SECTION = {
  label: "05 / CONTACT",
  title: "Let's build something together.",
  text: "Have an idea, a project or just a question? Send me a message and let's talk about it.",
};

// TODO: apni asli details yahan likhein
export const EMAIL = "alihaid757@gmail.com";
export const WHATSAPP = "923034831463";
export const LINKEDIN = "https://www.linkedin.com/in/ali-haider-92218541a/";
export const GITHUB = "https://github.com/alihaider5685";

export const CONTACT_LINKS: {
  label: string;
  value: string;
  href: string;
  icon: LucideIcon;
}[] = [
  {
    label: "Email",
    value: EMAIL,
    href: EMAIL ? `mailto:${EMAIL}` : "",
    icon: Mail,
  },
  {
    label: "WhatsApp",
    value: WHATSAPP ? `+${WHATSAPP}` : "",
    href: WHATSAPP ? `https://wa.me/${WHATSAPP}` : "",
    icon: MessageCircle,
  },
  {
    label: "LinkedIn",
    value: LINKEDIN ? "View profile" : "",
    href: LINKEDIN,
    icon: Briefcase,
  },
  {
    label: "GitHub",
    value: GITHUB ? "View profile" : "",
    href: GITHUB,
    icon: Code,
  },
];