import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { ScrollToPlugin } from "gsap/ScrollToPlugin"
import { SplitText } from "gsap/SplitText"
import { useGSAP } from "@gsap/react"

// Register once at module level; import GSAP from here, never from "gsap"
// directly, so registration always happens before first use.
gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollToPlugin, SplitText)

// Don't recalculate every trigger when the mobile address bar shows/hides;
// that resize alone would otherwise force a full layout pass mid-scroll.
ScrollTrigger.config({ ignoreMobileResize: true })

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

// Word-masked split used by every section heading. Splitting words (not
// lines) needs no layout measurement and never has to re-split on resize or
// font load, which keeps forced reflows off the main thread. The mask class
// gets vertical padding in globals.css so tight leading doesn't clip.
export const SPLIT_WORDS = {
  type: "words",
  mask: "words",
  wordsClass: "split-word",
} as const

/**
 * Runs `task` when the main thread is idle (macrotask fallback where
 * requestIdleCallback is missing). Used to set up below-the-fold animations
 * as small separate tasks after hydration instead of inside one long
 * hydration task. Returns a cancel function.
 */
export function whenIdle(task: () => void, timeout = 1500) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback(task, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(task, 1)
  return () => window.clearTimeout(id)
}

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
