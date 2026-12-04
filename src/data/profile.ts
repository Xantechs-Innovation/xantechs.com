/**
 * Personal profile — work history and social links shown in the About section.
 *
 * Only verified details are enabled below. Anything still unknown stays
 * commented out so the live site never shows a dead link or a fake role.
 */

import type { ComponentType } from "react";
import { Github, Linkedin, Mail } from "lucide-react";
import PlayStoreIcon from "@/components/ui/PlayStoreIcon";

export type Social = {
  label: string;
  href: string;
  icon: ComponentType<{ className?: string }>;
};

export type Job = {
  /** e.g. "2024 — Present" */
  period: string;
  role: string;
  company: string;
  /** One line: what you owned or shipped there. */
  summary: string;
};

export const socials: Social[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/xantechs-innovation-%F0%9F%92%A1-a7bba9395",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/Xantechs-Innovation",
    icon: Github,
  },
  {
    label: "Google Play",
    href: "https://play.google.com/store/apps/developer?id=Xantechs+Innovation",
    icon: PlayStoreIcon,
  },
  { label: "Email", href: "mailto:Xantechs00@gmail.com", icon: Mail },

  // Add these back with your real URLs, then import the icon at the top:
  //   import { Twitter } from "lucide-react";
  // { label: "X", href: "https://x.com/your-handle", icon: Twitter },
];

export const experience: Job[] = [
  {
    period: "2024 — Present",
    role: "Founder & Product Engineer",
    company: "XANTECHS INNOVATION",
    summary:
      "Design, build and ship every product end to end — four live on Google Play, from offline point-of-sale to football analytics.",
  },

  // Add previous roles here, most recent first. Copy this block per job:
  // {
  //   period: "2022 — 2024",
  //   role: "Your role",
  //   company: "Company name",
  //   summary: "One line on what you built or owned there.",
  // },
];
