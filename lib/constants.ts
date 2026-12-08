import {
  HeroHighlightsType,
  NavItem,
  PSCardsType,
  SolutionItemType,
} from "./types"
import { Laptop, Layers, Sparkles } from "lucide-react"

export const Name: string = "Govardhan Katta"

export const NavItems: NavItem[] = [
  { name: "Home", url: "/" },
  { name: "Service", url: "/service" },
  { name: "Work", url: "/work" },
]

export const heroHighlights: HeroHighlightsType[] = [
  { icon: Laptop, label: "Web Development" },
  { icon: Layers, label: "Custom Applications" },
  { icon: Sparkles, label: "AI Automations" },
]

export const PSCards : PSCardsType[] = [
  {
    num: "01",
    title: "A website that doesn't convert",
    desc: "Visitors arrive, but few become customers.",
    variant: "flat" as const,
  },
  {
    num: "02",
    title: "Too much manual work",
    desc: "Repetitive tasks consume time that could be spent growing your business.",
    variant: "elevated" as const,
  },
  {
    num: "03",
    title: "Technology that doesn't scale",
    desc: "Off-the-shelf solutions don't always fit your actual business needs.",
    variant: "stacked" as const,
  },
]

export const SolutionItem: SolutionItemType[] = [
  {
    num: "01",
    title: "Conversion-Focused Websites",
    description:
      "Turn your visitors into customers with clean, fast, and purposeful designs.",
  },
  {
    num: "02",
    title: "Workflow Automation",
    description:
      "Eliminate repetitive tasks and save hours every week with custom solutions.",
  },
  {
    num: "03",
    title: "Scalable Solutions",
    description:
      "Build flexible and future-ready applications that grow with your business.",
  },
  {
    num: "04",
    title: "Seamless Integrations",
    description:
      "Connect your tools and data into one smooth, efficient workflow.",
  },
  {
    num: "05",
    title: "Ongoing Support",
    description:
      "Get reliable, long-term support to keep everything running smoothly.",
  },
]
