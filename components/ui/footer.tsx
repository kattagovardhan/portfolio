import Link from "next/link"

import { FooterGroups, PersonalDetails } from "@/lib/constants"



export default function Footer() {
  return (
    <footer className="border-t-2 border-t-foreground/20 bg-background text-foreground">
      <div className="mx-auto w-full max-w-7xl px-6 pt-18 pb-12 lg:px-8">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[1fr_auto] lg:gap-20">
          <div className="max-w-115">
            <Link
              href="/"
              className="font-sans text-3xl font-bold tracking-tight text-primary"
            >
              {PersonalDetails.Name}
            </Link>

            <p className="sm:text-md mt-5 text-base leading-relaxed text-muted-foreground">
              I design and develop high-performing websites, applications, and
              AI automations that help businesses grow.
            </p>

            <div className="mt-14 flex flex-wrap gap-x-8 gap-y-3 font-mono text-xs text-muted-foreground sm:text-sm">
              <p>
                &copy; {new Date().getFullYear()} {PersonalDetails.Name}
              </p>
              <a
                href={`mailto:${PersonalDetails.email}`}
                className="transition-colors hover:text-foreground"
              >
                {PersonalDetails.email}
              </a>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-12 gap-y-10"
          >
            {FooterGroups.map((group) => (
              <div key={group.title}>
                <h3 className="mb-8 font-mono text-xs font-bold tracking-[0.14em] text-primary uppercase">
                  {group.title}
                </h3>

                <ul className="space-y-2">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className=" whitespace-nowrap text-sm text-muted-foreground transition-colors duration-200 hover:text-primary"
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
