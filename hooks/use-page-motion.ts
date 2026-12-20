import { useEffect, type RefObject } from "react"
import {
  gsap,
  MOTION,
  MOTION_OK,
  scrollToTarget,
  ScrollTrigger,
  SPLIT_LINES,
  SplitText,
  useGSAP,
} from "@/lib/gsap"

/**
 * Page-wide scroll reveals, driven by data attributes so sections can stay
 * Server Components. Everything plays once and is reverted on unmount.
 *
 * - `data-split`             heading lines rise out of a mask
 * - `data-rule="left|right|top"` accent rule draws in from that edge
 * - `data-reveal`            fades/lifts in, batched with its neighbours
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const q = (selector: string) =>
          gsap.utils.toArray<HTMLElement>(selector, scope.current)

        q("[data-split]").forEach((heading) => {
          SplitText.create(heading, {
            ...SPLIT_LINES,
            onSplit: (self) =>
              gsap.from(self.lines, {
                yPercent: 110,
                duration: 0.9,
                ease: MOTION.ease,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: heading,
                  start: MOTION.start,
                  once: true,
                },
              }),
          })
        })

        q("[data-rule]").forEach((rule) => {
          const edge = rule.dataset.rule || "left"
          const vertical = edge === "top"
          gsap.from(rule, {
            [vertical ? "scaleY" : "scaleX"]: 0,
            transformOrigin: edge,
            duration: vertical ? 1.4 : 0.8,
            ease: MOTION.easeInOut,
            scrollTrigger: {
              trigger: rule,
              start: vertical ? "top 75%" : MOTION.start,
              once: true,
            },
          })
        })

        const reveals = q("[data-reveal]")
        if (reveals.length) {
          gsap.set(reveals, { autoAlpha: 0, y: MOTION.distance })
          ScrollTrigger.batch(reveals, {
            start: MOTION.start,
            once: true,
            onEnter: (batch) =>
              gsap.to(batch, {
                autoAlpha: 1,
                y: 0,
                duration: MOTION.duration,
                ease: MOTION.ease,
                stagger: MOTION.stagger,
                overwrite: true,
                clearProps: "transform",
              }),
          })
        }
      })

      return () => mm.revert()
    },
    { scope }
  )

  // In-page anchors (#work, #contact): eased ScrollToPlugin scroll instead of
  // CSS smooth scrolling, which ignores prefers-reduced-motion and fights GSAP.
  // Capture phase so it runs before next/link handles the click.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      const link = (event.target as Element | null)?.closest("a")
      const hash = link?.getAttribute("href")
      if (!hash?.startsWith("#") || hash.length < 2) return
      const target = document.getElementById(decodeURIComponent(hash.slice(1)))
      if (!target) return

      event.preventDefault()
      scrollToTarget(target)
      history.pushState(null, "", hash)
    }

    window.addEventListener("click", onClick, true)
    return () => {
      window.removeEventListener("click", onClick, true)
      gsap.killTweensOf(window)
    }
  }, [])
}
