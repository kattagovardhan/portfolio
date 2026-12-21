import {
  HeroHighlightsType,
  NavItem,
  ProcessStepsTypes,
  PSCardsType,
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
  githubUsername: "kattagovardhan",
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

// Prices and timelines are public commitments: keep them in step with `Faqs`.
export const Service: ServiceItem[] = [
  {
    slug: "landing-pages",
    title: "Landing Pages",
    goodFor:
      "A good fit if you're launching an offer, running a campaign or sending people from social media to one clear action.",
    description: "One focused page that turns visitors into enquiries.",
    icon: AppWindow,
    includes: [
      "Design and development",
      "Mobile layout and fast loading",
      "WhatsApp or email enquiry form",
    ],
    timeline: "1–2 weeks",
    price: "From ₹5,000",
  },
  {
    slug: "websites",
    title: "Custom Websites",
    goodFor:
      "A good fit if customers look you up before they call, or your current site is slow, dated or hard to use on a phone.",
    description: "A multi-page site built around your brand and customers.",
    icon: Layers,
    includes: [
      "Up to 5 custom pages",
      "Basic SEO and analytics setup",
      "Domain and hosting setup",
    ],
    timeline: "2–4 weeks",
    price: "From ₹15,000",
  },
  {
    slug: "apps",
    title: "App Development",
    goodFor:
      "A good fit if spreadsheets and off-the-shelf tools no longer match how you work, or you have a product idea to launch.",
    description: "Web and mobile apps that fit the way your business works.",
    icon: SmartphoneIcon,
    includes: [
      "User accounts and secure login",
      "Database and admin dashboard",
      "Launch and handover",
    ],
    timeline: "4–8 weeks",
    price: "From ₹30,000",
  },
  {
    slug: "ai-automation",
    title: "AI Automation",
    goodFor:
      "A good fit if your team keeps copying data between tools, answering the same questions or sorting enquiries by hand.",
    description: "Hand repetitive work to a system that runs on its own.",
    icon: Sparkles,
    includes: [
      "One workflow mapped and automated",
      "Connected to the tools you use",
      "Testing and a short walkthrough",
    ],
    timeline: "1–3 weeks",
    price: "From ₹10,000",
  },
  {
    slug: "maintenance",
    title: "Web or App Maintenance",
    goodFor:
      "A good fit if you already have a website or app and want someone reliable to look after it.",
    description: "Keep your site or app secure, current and running smoothly.",
    icon: Wrench,
    includes: ["Updates and backups", "Bug fixes", "Small content changes"],
    timeline: "Monthly",
    price: "From ₹1,500/month",
  },
]

export const AboutFacts = [
  { label: "Background", value: "Computer Science graduate" },
  { label: "Interfaces", value: "React, Next.js, TypeScript, Tailwind CSS" },
  { label: "Backend", value: "Node.js, Express, REST APIs, authentication" },
  { label: "Data and hosting", value: "MongoDB, MySQL, Redis, Docker, AWS" },
]

export const Faqs = [
  {
    question: "How does payment work?",
    answer:
      "You get a fixed quote before any work starts. Half is paid upfront, and the other half when the project is ready to launch.",
  },
  {
    question: "How long will my project take?",
    answer:
      "Most landing pages take 1–2 weeks and websites take 2–4 weeks. Apps and automations depend on what's needed, so your quote will include a timeline.",
  },
  {
    question: "What if I want changes?",
    answer:
      "Two rounds of revisions are included. If you want something new added later, I'll quote for it before starting.",
  },
  {
    question: "What happens after launch?",
    answer:
      "I fix any bugs in the work I delivered free for 30 days. After that, you can choose a monthly maintenance plan or manage it yourself.",
  },
  {
    question: "What do you need from me?",
    answer:
      "Your logo, text and photos if you have them, plus a few examples of sites or apps you like. If you're starting from nothing, a short description of your business is enough.",
  },
  {
    question: "Will I own the finished work?",
    answer:
      "Yes. Once the final payment is made, the code, content and accounts for your project are yours.",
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
      { label: "About", href: "/#about" },
      { label: "FAQ", href: "/#faq" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Landing pages", href: "/service#landing-pages" },
      { label: "Websites", href: "/service#websites" },
      { label: "Apps", href: "/service#apps" },
      { label: "AI automation", href: "/service#ai-automation" },
      { label: "Maintenance", href: "/service#maintenance" },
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
