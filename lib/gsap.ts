import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

// Register once at module level; import GSAP from here, never from "gsap"
// directly, so registration always happens before first use.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, SplitText)

// Motion tokens: one ease family, short durations, small distances.
export const MOTION = {
  ease: "power3.out",
  easeInOut: "power2.inOut",
  duration: 0.7,
  distance: 20,
  stagger: 0.08,
  start: "top 85%",
} as const

// Animations are only registered under this query. When the user prefers
// reduced motion nothing is created and content renders in its final state.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)"

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && !window.matchMedia(MOTION_OK).matches

// Line-masked split used by every heading. The mask class gets a little
// vertical padding in globals.css so tight line-heights don't clip descenders.
export const SPLIT_LINES = {
  type: "lines",
  mask: "lines",
  linesClass: "split-line",
  autoSplit: true,
} as const

/** Smoothly scrolls the window to an element or y position. */
export function scrollToTarget(target: Element | number, duration = 1) {
  gsap.to(window, {
    scrollTo: { y: target, autoKill: true },
    duration: prefersReducedMotion() ? 0 : duration,
    ease: "power3.inOut",
    overwrite: true,
  })
}

export { gsap, ScrollTrigger, SplitText, useGSAP }
