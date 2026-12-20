"use client"

import { useRef } from "react"
import {
  gsap,
  MOTION,
  MOTION_OK,
  SPLIT_LINES,
  SplitText,
  useGSAP,
} from "@/lib/gsap"

// Plays the above-the-fold intro once on mount: eyebrow, then the headline
// rising line by line out of a mask, then the supporting content.
// `[data-hero-reveal]` items are hidden by CSS before hydration (see
// globals.css) so there is no flash; with reduced motion they are never
// hidden and nothing animates.
export default function HeroReveal({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const scope = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        const root = scope.current
        const headline = root?.querySelector("h1")
        if (!root || !headline) return

        const [eyebrow, ...rest] = gsap.utils
          .toArray<HTMLElement>("[data-hero-reveal]", root)
          .filter((el) => el !== headline)

        // The timeline is built inside onSplit and returned, so a re-split
        // (font load, resize) rebuilds it at the same progress.
        SplitText.create(headline, {
          ...SPLIT_LINES,
          onSplit: (self) =>
            gsap
              .timeline({
                defaults: { ease: MOTION.ease, duration: MOTION.duration },
                delay: 0.1,
              })
              // fromTo, not from: the CSS start state is visibility: hidden,
              // which from() would read back as the end state.
              .fromTo(
                eyebrow,
                { autoAlpha: 0, y: 10 },
                { autoAlpha: 1, y: 0, clearProps: "transform" }
              )
              .set(headline, { autoAlpha: 1 }, 0.15)
              .fromTo(
                self.lines,
                { yPercent: 110 },
                { yPercent: 0, duration: 0.9, stagger: 0.1 },
                0.15
              )
              .fromTo(
                rest,
                { autoAlpha: 0, y: MOTION.distance },
                {
                  autoAlpha: 1,
                  y: 0,
                  stagger: MOTION.stagger,
                  clearProps: "transform",
                },
                "-=0.5"
              ),
        })
      })

      return () => mm.revert()
    },
    { scope }
  )

  return (
    <div ref={scope} className={className}>
      {children}
    </div>
  )
}
