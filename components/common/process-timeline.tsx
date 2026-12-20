"use client"

import { useRef } from "react"
import { gsap, MOTION_OK, useGSAP, whenIdle } from "@/lib/gsap"

// Right column of "How I Work". Everything here is tied to scroll position
// (scrubbed): the vertical line draws down and each step reveals as you
// scroll down, and both reverse as you scroll back up.
export default function ProcessTimeline({
  children,
}: {
  children: React.ReactNode
}) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Below the fold: set up in an idle task, not during hydration.
      mm.add(MOTION_OK, (context) =>
        whenIdle(() =>
          context.add(() => {
            const q = (selector: string) =>
              gsap.utils.toArray<HTMLElement>(selector, root.current)

            // Line draws from the first step to the last across the whole list.
            gsap.fromTo(
              q("[data-timeline-line]"),
              { scaleY: 0 },
              {
                scaleY: 1,
                transformOrigin: "top",
                ease: "none",
                scrollTrigger: {
                  trigger: root.current,
                  start: "top 75%",
                  end: "bottom 60%",
                  scrub: 0.6,
                },
              }
            )

            // Each step has its own scrubbed window as it enters the viewport:
            // icon pops in, then number, title and description lift in.
            q("[data-step]").forEach((step) => {
              gsap
                .timeline({
                  defaults: { ease: "power2.out" },
                  scrollTrigger: {
                    trigger: step,
                    start: "top 85%",
                    end: "top 60%",
                    scrub: 0.6,
                  },
                })
                .fromTo(
                  step.querySelector("[data-step-icon]"),
                  { autoAlpha: 0, scale: 0.6 },
                  { autoAlpha: 1, scale: 1, duration: 0.4 }
                )
                .fromTo(
                  step.querySelectorAll("[data-step-text] > *"),
                  { autoAlpha: 0, y: 14 },
                  { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 },
                  0.15
                )
            })
          })
        )
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} className="relative">
      <div
        aria-hidden="true"
        data-timeline-line
        className="absolute top-7 bottom-7 left-6 w-px bg-foreground/15 sm:left-7"
      />
      {children}
    </div>
  )
}
