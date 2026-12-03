import {
  InstagramIcon,
  WhatsappIcon,
  WordpressIcon,
} from "@hugeicons/core-free-icons"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  BotIcon,
  ChartLineIcon,
  LayoutTemplateIcon,
  MapPinIcon,
  PaletteIcon,
  SearchCheckIcon,
  WorkflowIcon,
} from "lucide-react"

import {
  ClaudeIcon,
  CssIcon,
  GoogleIcon,
  JsIcon,
  MetaIcon,
  OpenAIIcon,
  ReactIcon,
} from "@/components/icons"

import type { TechStack } from "../types/tech-stack"

export const TECH_STACK: TechStack[] = [
  // Grouped by category, in the order the section should read.
  {
    key: "meta-ads",
    title: "Meta Ads Manager",
    href: "https://www.facebook.com/business/tools/ads-manager",
    icon: <MetaIcon />,
    categories: ["Paid ads"],
  },
  {
    key: "meta-business-suite",
    title: "Meta Business Suite",
    href: "https://business.facebook.com",
    icon: <HugeiconsIcon icon={InstagramIcon} />,
    categories: ["Paid ads"],
  },
  {
    key: "google-ads",
    title: "Google Ads",
    href: "https://ads.google.com",
    icon: <GoogleIcon />,
    categories: ["Paid ads"],
  },
  {
    key: "whatsapp-leads",
    title: "WhatsApp lead gen",
    href: "https://business.whatsapp.com",
    icon: <HugeiconsIcon icon={WhatsappIcon} />,
    categories: ["Paid ads"],
  },
  {
    key: "search-console",
    title: "Google Search Console",
    href: "https://search.google.com/search-console",
    icon: <SearchCheckIcon />,
    categories: ["SEO"],
  },
  {
    key: "google-business-profile",
    title: "Google Business Profile",
    href: "https://www.google.com/business/",
    icon: <MapPinIcon />,
    categories: ["SEO"],
  },
  {
    key: "rank-math",
    title: "Rank Math",
    href: "https://rankmath.com",
    icon: <ChartLineIcon />,
    categories: ["SEO"],
  },
  {
    key: "canva",
    title: "Canva",
    href: "https://www.canva.com",
    icon: <PaletteIcon />,
    categories: ["Content"],
  },
  {
    key: "wordpress",
    title: "WordPress",
    href: "https://wordpress.org",
    icon: <HugeiconsIcon icon={WordpressIcon} />,
    categories: ["Web"],
  },
  {
    key: "elementor",
    title: "Elementor",
    href: "https://elementor.com",
    icon: <LayoutTemplateIcon />,
    categories: ["Web"],
  },
  {
    key: "html-css",
    title: "HTML & CSS",
    href: "https://developer.mozilla.org/en-US/docs/Web/HTML",
    icon: <CssIcon />,
    categories: ["Web"],
  },
  {
    key: "javascript",
    title: "JavaScript",
    href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
    icon: <JsIcon />,
    categories: ["Web"],
  },
  {
    key: "react",
    title: "React (MERN)",
    href: "https://react.dev",
    icon: <ReactIcon />,
    categories: ["Web"],
  },
  {
    key: "n8n",
    title: "n8n",
    href: "https://n8n.io",
    icon: <WorkflowIcon />,
    categories: ["Automation & AI"],
  },
  {
    key: "whatsapp-chatbots",
    title: "WhatsApp chatbots",
    href: "https://developers.facebook.com/docs/whatsapp",
    icon: <BotIcon />,
    categories: ["Automation & AI"],
  },
  {
    key: "chatgpt",
    title: "ChatGPT",
    href: "https://chatgpt.com",
    icon: <OpenAIIcon />,
    categories: ["Automation & AI"],
  },
  {
    key: "claude",
    title: "Claude",
    href: "https://claude.ai",
    icon: <ClaudeIcon />,
    categories: ["Automation & AI"],
  },
]
