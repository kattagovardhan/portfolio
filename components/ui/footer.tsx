import Link from "next/link"

import { ContactDetails, Name, SocialConfig } from "@/lib/constants"

const footerGroups = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "My work", href: "#work" },
      { label: "How I work", href: "#how-i-work" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "Web development", href: "#contact" },
      { label: "Custom applications", href: "#contact" },
      { label: "AI automation", href: "#contact" },
    ],
  },
  {
    title: "Connect",
    links: [
      {
        label: "LinkedIn",
        href: `https://www.linkedin.com/in/${SocialConfig.linkedinUsername}/`,
      },
      {
        label: "Instagram",
        href: `https://ig.me/m/${SocialConfig.instagramUsername}`,
      },
      { label: "Start a project", href: "#contact" },
    ],
  },
  {
    title: "Legal",
    links: [{ label: "Privacy Policy", href: "/privacy-policy" }],
  },
]

export default function Footer() {
  return (
    <footer className="border-t-2 border-t-foreground/20 bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 pt-18 pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div className="max-w-115">
            <Link
              href="/"
              className="font-serif text-3xl font-bold tracking-tight text-primary"
            >
              {Name}
            </Link>

            <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-md">
              I design and develop high-performing websites, applications, and
              AI automations that help businesses grow.
            </p>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-muted-foreground sm:text-sm">
              <p>
                &copy; {new Date().getFullYear()} {Name}
              </p>
              <a
                href={`mailto:${ContactDetails.email}`}
                className="transition-colors hover:text-foreground"
              >
                {ContactDetails.email}
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-12 gap-y-10"
          >
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-8 text-xs font-bold tracking-[0.14em] text-primary uppercase">
                  {group.title}
                </h3>

                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-base whitespace-nowrap text-muted-foreground transition-colors duration-200 hover:text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  )
}
