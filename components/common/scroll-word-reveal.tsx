"use client"

import { useRef } from "react"
import { gsap, MOTION_OK, SplitText, useGSAP, whenIdle } from "@/lib/gsap"

// Client motion shell for the server-rendered How I Work circle. The heading
// is tied to scroll position (scrubbed): it reveals word by word as you scroll
// down and hides again as you scroll back up. Expects a `[data-eyebrow]` and
// an `h2` inside.
export default function ScrollWordReveal({
  children,
  ...props
}: React.ComponentProps<"div">) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Below the fold: set up in an idle task, not during hydration.
      mm.add(MOTION_OK, (context) =>
        whenIdle(() =>
          context.add(() => {
            const eyebrow = root.current?.querySelector("[data-eyebrow]")
            const heading = root.current?.querySelector("h2")
            if (!eyebrow || !heading) return

            SplitText.create(heading, {
              type: "words",
              onSplit: (self) =>
                gsap
                  .timeline({
                    defaults: { ease: "power2.out" },
                    scrollTrigger: {
                      trigger: root.current,
                      start: "top 75%",
                      end: "center 55%",
                      scrub: 0.6,
                    },
                  })
                  .fromTo(
                    eyebrow,
                    { autoAlpha: 0, y: 10 },
                    { autoAlpha: 1, y: 0, duration: 0.4 }
                  )
                  .fromTo(
                    self.words,
                    { autoAlpha: 0, y: "0.35em" },
                    { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.12 },
                    0.15
                  ),
            })
          })
        )
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} {...props}>
      {children}
    </div>
  )
}
