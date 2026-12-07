import { LucideIcon } from "lucide-react"

export type NavItem = {
  name: string
  url: string
}

export type CTAButtonType = {
  text: string
  icon: LucideIcon
  variant: "default" | "circle"
  onClick?: () => void
}


export type HeroHighlightsType = {
  icon: LucideIcon,
  label : string
}
