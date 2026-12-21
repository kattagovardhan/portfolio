"use client"

import { NavItems, PersonalDetails } from "@/lib/constants"
import Link from "next/link"
import { usePathname } from "next/navigation"
import CTAButton from "./common/cta-button"
import { Menu, MoveRight, X } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { gsap, MOTION, MOTION_OK, ScrollTrigger, useGSAP } from "@/lib/gsap"

export default function NavBar() {
  const pathname = usePathname()
  const navRef = useRef<HTMLElement>(null)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  // Small-screen menu: Escape, a click outside, or scrolling away closes it.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
    const onPointerDown = (event: PointerEvent) => {
      if (!navRef.current?.contains(event.target as Node)) setMenuOpen(false)
    }
    const onScroll = () => setMenuOpen(false)

    window.addEventListener("keydown", onKeyDown)
    window.addEventListener("pointerdown", onPointerDown)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => {
      window.removeEventListener("keydown", onKeyDown)
      window.removeEventListener("pointerdown", onPointerDown)
      window.removeEventListener("scroll", onScroll)
    }
  }, [menuOpen])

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
      <Link href="/" onClick={closeMenu} className={navPillStyles}>
        <span className="text-lg whitespace-nowrap md:text-xl">
          {PersonalDetails.Name}
        </span>
      </Link>

      <ul className={`${navPillStyles} gap-2 text-foreground/60 max-md:hidden`}>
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

      <div className="max-md:hidden">
        <CTAButton text="Get in Touch" icon={MoveRight} variant="default" />
      </div>

      <button
        ref={menuButtonRef}
        type="button"
        onClick={() => setMenuOpen((open) => !open)}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        className="flex size-12 items-center justify-center rounded-full border border-foreground/10 bg-background/80 shadow-sm backdrop-blur-md focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none md:hidden"
      >
        {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      <div
        id="mobile-menu"
        hidden={!menuOpen}
        className="absolute inset-x-0 top-full mt-3 rounded-3xl border border-foreground/10 bg-background p-3 shadow-lg md:hidden"
      >
        <ul className="flex flex-col gap-1">
          {NavItems.map((item) => {
            const isActive = pathname === item.url

            return (
              <li key={item.url}>
                <Link
                  href={item.url}
                  onClick={closeMenu}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex h-12 items-center rounded-2xl px-4 text-base font-medium transition-colors hover:bg-foreground/5 ${
                    isActive ? "bg-foreground/5 text-primary" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            )
          })}
          <li>
            <Link
              href="/#contact"
              onClick={closeMenu}
              className="mt-2 flex h-12 items-center justify-between rounded-2xl bg-primary px-4 text-base font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Get in Touch
              <MoveRight className="size-5" />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}
