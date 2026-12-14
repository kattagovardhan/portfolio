"use client"

import { NavItems, PersonalDetails } from "@/lib/constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import CTAButton from "./common/cta-button"
import { MoveRight } from "lucide-react"

export default function NavBar() {
  const pathname = usePathname()

  const navPillStyles = `
    flex h-12 items-center justify-center
    rounded-full px-5
    border border-foreground/10
    bg-background/50
    backdrop-blur-xl
    shadow-sm
    transition-all duration-300
  `

  return (
    <nav className="fixed top-6 left-1/2 z-50 flex w-[90%] max-w-6xl -translate-x-1/2 items-center justify-between">
      <Link href="/" className={navPillStyles}>
        <h1 className="text-xl">{PersonalDetails.Name}</h1>
      </Link>

      <ul className={`${navPillStyles} gap-2 text-foreground/60`}>
        {NavItems.map((item) => {
          const isActive = pathname === item.url

          return (
            <li key={item.url}>
              <Link
                href={item.url}
                aria-current={isActive ? "page" : undefined}
                className={`relative flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium transition-all duration-300 hover:text-foreground ${
                  isActive ? "bg-foreground/10 text-primary" : ""
                } `}
              >
                {item.name}
              </Link>
            </li>
          )
        })}
      </ul>

      <CTAButton text="Get in Touch" icon={MoveRight} variant="default" />
    </nav>
  )
}
