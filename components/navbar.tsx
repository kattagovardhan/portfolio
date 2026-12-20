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

      mm.add(MOTION_OK, () => {
        // Entrance: the three pills drop in just after the hero eyebrow.
        // fromTo because CSS hides them before hydration (globals.css).
        gsap.fromTo(
          nav.children,
          { autoAlpha: 0, y: -16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.8,
            ease: MOTION.ease,
            stagger: MOTION.stagger,
            delay: 0.25,
            clearProps: "transform",
          }
        )

        // Tuck away while scrolling down, return on any scroll up. Always
        // shown near the top and whenever focus moves into the nav.
        const hide = gsap.to(nav, {
          yPercent: -200,
          duration: 0.45,
          ease: MOTION.easeInOut,
          paused: true,
        })

        ScrollTrigger.create({
          start: 0,
          end: "max",
          onUpdate: (self) => {
            const tucked = self.direction === 1 && self.scroll() > 120
            if (tucked) hide.play()
            else hide.reverse()
          },
        })

        const show = () => hide.reverse()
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
    backdrop-blur-xl
    shadow-sm
    transition-[background-color,border-color,box-shadow] duration-300
  `

  return (
    <nav
      ref={navRef}
      data-nav-reveal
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
