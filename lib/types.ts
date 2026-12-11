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
  icon: LucideIcon
  label: string
}

export type CubeVariant = "flat" | "elevated" | "stacked"

export type PSCardsType = {
  num: string
  title: string
  desc: string
  variant: CubeVariant
}

export type SolutionItemType = {
  num: string
  title: string
  description: string
  highlighted?: boolean
}

export type ProcessStepsTypes = {
  number: string
  title: string
  description: string
  icon: LucideIcon
}
export type SelectedProject = {
  id: string
  title: string
  category: string
  shortDescription: string
  detailedDescription: string
  image?: string
  technologies: string[]
  liveUrl?: string
  caseStudyUrl?: string
}

export type ServiceItem = {
  title: string
  description: string
  icon: LucideIcon
}

export type Answers = {
  service: string
  stage: string
  timeline: string
  budget: string
}
