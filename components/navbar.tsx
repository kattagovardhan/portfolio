"use client"

import { NavItems, PersonalDetails } from "@/lib/constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import CTAButton from "./common/cta-button"
import { MoveRight } from "lucide-react"
import { useRef } from "react"
import { gsap, MOTION, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

export default function NavBar() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const nav = navRef.current
      if (!nav) return
      const mm = gsap.matchMedia()

      // Entrance runs in CSS on first paint ([data-nav-intro], globals.css).
      mm.add(MOTION_OK, () => {
        // Tuck away while scrolling down, return on any scroll up. Always
        // shown near the top and whenever focus moves into the nav. Each change
        // is its own ease-out tween; overwrite retargets mid-motion.
        let tucked = false
        const setTucked = (next: boolean) => {
          if (next === tucked) return
          tucked = next
          gsap.to(nav, {
            yPercent: next ? -200 : 0,
            duration: next ? 0.3 : 0.25,
            ease: MOTION.ease,
            overwrite: true,
          })
        }

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) =>
            setTucked(self.direction === 1 && self.scroll() > 120),
        })

        const show = () => setTucked(false)
        nav.addEventListener("focusin", show)
        return () => nav.removeEventListener("focusin", show)
      })

      return () => mm.revert()
    },
    { scope: navRef }
  )

  const navPillStyles = `
    flex h-12 items-center justify-center
    rounded-full px-5
    border border-foreground/10
    bg-background/50
    backdrop-blur-md sm:backdrop-blur-xl
    shadow-sm
    transition-[background-color,border-color,box-shadow] duration-300
  `

  return (
    <nav
      ref={navRef}
      data-nav-intro
      className="fixed top-6 left-1/2 z-50 flex w-[90%] max-w-6xl -translate-x-1/2 items-center justify-between"
    >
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
                className={`relative flex h-9 items-center justify-center rounded-full px-4 text-sm font-medium transition-colors hover:text-foreground ${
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
