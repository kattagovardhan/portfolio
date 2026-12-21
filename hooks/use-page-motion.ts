import { useEffect, type RefObject } from "react"
import {
  gsap,
  MOTION,
  MOTION_OK,
  scrollToTarget,
  ScrollTrigger,
  SPLIT_WORDS,
  SplitText,
  useGSAP,
  whenIdle,
} from "@/lib/gsap"

/**
 * Page-wide scroll reveals, driven by data attributes so sections can stay
 * Server Components. Everything plays once and is reverted on unmount.
 *
 * - `data-split`             heading words rise out of their masks
 * - `data-drift="12"`        decoration sinks by that yPercent while its
 *                            section scrolls away (scrubbed)
 * - `data-rule="left|right|top"` accent rule draws in from that edge
 * - `data-reveal`            fades/lifts in, batched with its neighbours
 */
export function usePageMotion(scope: RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, (context) => {
        const root = scope.current
        if (!root) return

        // One section per idle task, top to bottom: hydration stays short and
        // no single setup task blocks the main thread for long. Content that
        // is already on screen when its section is set up (reload mid-page,
        // a /#contact deep link) is left in its final state, so the deferral
        // never hides and replays something the visitor is reading.
        const setupSection = (section: HTMLElement) => {
          const q = (selector: string) =>
            gsap.utils.toArray<HTMLElement>(selector, section)

          // Reads first, then writes, so this task forces at most one layout.
          // Anything at or above its trigger line (`top 85%`, MOTION.start;
          // `top 75%` for vertical rules) is skipped.
          const viewport = window.innerHeight
          const below = (el: HTMLElement, ratio = 0.85) =>
            el.getBoundingClientRect().top > viewport * ratio
          const splits = q("[data-split]").filter((el) => below(el))
          const rules = q("[data-rule]").filter((el) =>
            below(el, el.dataset.rule === "top" ? 0.75 : 0.85)
          )
          const reveals = q("[data-reveal]").filter((el) => below(el))

          splits.forEach((heading) => {
            SplitText.create(heading, {
              ...SPLIT_WORDS,
              onSplit: (self) =>
                gsap.from(self.words, {
                  yPercent: 110,
                  duration: 0.8,
                  ease: MOTION.ease,
                  stagger: 0.04,
                  scrollTrigger: {
                    trigger: heading,
                    start: MOTION.start,
                    once: true,
                  },
                }),
            })
          })

          q("[data-drift]").forEach((layer) => {
            gsap.to(layer, {
              yPercent: Number(layer.dataset.drift) || 12,
              ease: "none",
              scrollTrigger: {
                trigger: layer.closest("section") ?? layer,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            })
          })

          rules.forEach((rule) => {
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
        }

        const queue = gsap.utils.toArray<HTMLElement>(":scope > *", root)
        let cancel = () => {}
        const runNext = () => {
          const section = queue.shift()
          if (!section) return
          context.add(() => setupSection(section))
          cancel = whenIdle(runNext)
        }
        runNext() // the hero (only a cheap drift) is set up immediately

        return () => cancel()
      })

      return () => mm.revert()
    },
    { scope }
  )

  // In-page anchors (#work, /#contact): eased ScrollToPlugin scroll instead of
  // CSS smooth scrolling, which ignores prefers-reduced-motion and fights GSAP.
  // Capture phase so it runs before next/link handles the click.
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
        return
      }
      const link = (event.target as Element | null)?.closest("a")
      if (!link || link.target === "_blank") return
      if (link.origin !== location.origin) return
      if (link.pathname !== location.pathname) return
      const hash = link.hash
      if (hash.length < 2) return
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
