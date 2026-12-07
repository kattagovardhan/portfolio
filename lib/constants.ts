import { HeroHighlightsType, NavItem } from "./types"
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
