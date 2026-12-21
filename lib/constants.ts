import {
  HeroHighlightsType,
  NavItem,
  ProcessStepsTypes,
  PSCardsType,
  SolutionItemType,
  SelectedProject,
  ServiceItem,
  Answers,
} from "./types"
import {
  Laptop,
  Layers,
  Sparkles,
  Code2,
  Layers3,
  Rocket,
  Search,
  Zap,
  Headphones,
  AppWindow,
  SmartphoneIcon,
  Wrench,
} from "lucide-react"

export const PersonalDetails = {
  Name: "Govardhan Katta",
  phone: "+91 83095 20528",
  email: "govardhankatta.dev@gmail.com",
  whatsappNumber: "918309520528",
  linkedinUsername: "govardhan-katta",
  instagramUsername: "thegovardhankatta",
}

export const NavItems: NavItem[] = [
  { name: "Home", url: "/" },
  { name: "Services", url: "/service" },
  { name: "Work", url: "/work" },
]

export const heroHighlights: HeroHighlightsType[] = [
  { icon: Laptop, label: "Web Development" },
  { icon: Layers, label: "Custom Applications" },
  { icon: Sparkles, label: "AI Automations" },
]

export const PSCards: PSCardsType[] = [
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

export const PROCESS_STEPS: ProcessStepsTypes[] = [
  {
    number: "01",
    title: "Discover",
    description:
      "Understand your business, goals, and challenges to make sure we're solving the right problem.",
    icon: Search,
  },
  {
    number: "02",
    title: "Plan",
    description:
      "Define the requirements, scope, and a clear roadmap for the project.",
    icon: Layers3,
  },
  {
    number: "03",
    title: "Build",
    description:
      "Design and develop a high-quality solution that's functional, user-friendly, and scalable.",
    icon: Code2,
  },
  {
    number: "04",
    title: "Deliver & Support",
    description:
      "Launch your product, hand it over, and provide ongoing support to keep it running smoothly.",
    icon: Rocket,
  },
]

// Add a public asset path to `image` when a real project screenshot is available.
export const selectedProjects: SelectedProject[] = [
  {
    id: "northstar",
    title: "Northstar Studio",
    category: "Business Website",
    shortDescription:
      "A clear, confident digital home for a growing creative practice.",
    detailedDescription:
      "A conversion-focused web experience built around strong positioning, thoughtful motion, and an easy path to start a conversation.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    liveUrl: "#",
    caseStudyUrl: "/work",
  },
  {
    id: "fieldnote",
    title: "Fieldnote",
    category: "Custom Web Application",
    shortDescription:
      "A calmer way for distributed teams to collect and share insight.",
    detailedDescription:
      "A focused product interface that turns scattered notes into a useful, searchable source of truth for teams on the move.",
    technologies: ["React", "Node.js", "PostgreSQL"],
    liveUrl: "#",
    caseStudyUrl: "/work",
  },
  {
    id: "relay",
    title: "Relay Commerce",
    category: "E-commerce",
    shortDescription:
      "A considered storefront designed to make good products easier to discover.",
    detailedDescription:
      "A flexible commerce foundation with editorial storytelling, a frictionless purchase path, and a system that can grow with the catalogue.",
    technologies: ["Next.js", "Shopify", "Motion"],
    liveUrl: "#",
    caseStudyUrl: "/work",
  },
]

export const Highlights = [
  { icon: Zap, label: "Business-focused solutions" },
  { icon: Code2, label: "Clean, scalable, and reliable" },
  { icon: Headphones, label: "Ongoing support & maintenance" },
]

export const Service: ServiceItem[] = [
  {
    title: "Landing Pages",
    description:
      "High-converting, focused pages to turn visitors into customers.",
    icon: AppWindow,
  },
  {
    title: "Custom Websites",
    description:
      "Tailored, scalable websites that fit your brand and business needs.",
    icon: Layers,
  },
  {
    title: "App Development",
    description:
      "Modern web and mobile applications that solve real business problems.",
    icon: SmartphoneIcon,
  },
  {
    title: "AI Automation",
    description:
      "Automate repetitive work, streamline operations, and save valuable time.",
    icon: Sparkles,
  },
  {
    title: "Web or App Maintenance",
    description:
      "Keep your website or app secure, up-to-date, and running smoothly.",
    icon: Wrench,
  },
]

// Each `value` is a phrase used in the contact form's generated message.
export const Options = {
  service: [
    { value: "a high-converting website", label: "High-Converting Website" },
    { value: "a full-stack web app", label: "Full-Stack Web App" },
    { value: "an AI workflow automation", label: "AI Workflow Automation" },
    {
      value: "a website redesign and speed fix",
      label: "Redesign & Optimization",
    },
  ],
  stage: [
    { value: "It's just an idea right now", label: "Just an idea" },
    { value: "I have designs or specs ready", label: "Designs / specs ready" },
    {
      value: "I have an existing product that needs upgrades",
      label: "Existing site / app",
    },
  ],
  timeline: [
    { value: "I'd like it done within 2 weeks", label: "ASAP (1–2 weeks)" },
    { value: "I'd like it done this month", label: "This month" },
    { value: "My timeline is flexible", label: "Flexible" },
  ],
  budget: [
    { value: "my budget is under ₹25,000", label: "Under ₹25,000" },
    { value: "my budget is ₹25,000 – ₹75,000", label: "₹25,000 – ₹75,000" },
    { value: "my budget is ₹75,000 – ₹1,50,000", label: "₹75,000 – ₹1,50,000" },
    { value: "my budget is ₹1,50,000+", label: "₹1,50,000+" },
    { value: "I'm open to discussing the budget", label: "Not sure yet" },
  ],
}

export const EmptyAnswers: Answers = {
  service: "",
  stage: "",
  timeline: "",
  budget: "",
}

export const FooterGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "My work", href: "/#work" },
      { label: "How I work", href: "/#how-i-work" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web development", href: "/#contact" },
      { label: "Custom applications", href: "/#contact" },
      { label: "AI automation", href: "/#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "LinkedIn",
        href: `https://www.linkedin.com/in/${PersonalDetails.linkedinUsername}/`,
      },
      {
        label: "Instagram",
        href: `https://ig.me/m/${PersonalDetails.instagramUsername}`,
      },
      { label: "Start a project", href: "/#contact" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
  },
]
