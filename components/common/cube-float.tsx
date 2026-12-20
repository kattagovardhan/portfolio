"use client"

import { useRef } from "react"
import { gsap, MOTION_OK, ScrollTrigger, useGSAP, whenIdle } from "@/lib/gsap"

// Client motion shell for the server-rendered isometric SVG
// (IsometricCubes.tsx): only this wrapper hydrates, not the ~200 polygons.
// Columns ([data-column]) bob in a continuous diagonal wave; the highlighted
// cube ([data-float]) floats on its own rhythm.

const LIFT = 7 // SVG units a column rises (dz = 24, so under a third of a cube)
const PERIOD = 1.6 // seconds for one rise or fall
const WAVE_STEP = 0.22 // delay per diagonal step from the back corner
const MAX_WAVE = 4 // x + y of the front corner (2, 2)

export default function CubeFloat({
  children,
  className,
}: {
  children: React.ReactNode
  className?: string
}) {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const svg = root.current
      if (!svg) return
      const mm = gsap.matchMedia()

      // Continuous by design. Reduced motion leaves the illustration static.
      // Below the fold: set up in an idle task, not during hydration.
      mm.add(MOTION_OK, (context) =>
        whenIdle(() =>
          context.add(() => {
            const tl = gsap.timeline({ paused: true })

            // Columns bob in a diagonal wave, back corner (0,0) leading.
            gsap.utils
              .toArray<SVGGElement>("[data-column]", svg)
              .forEach((column) => {
                const wave = Number(column.dataset.wave)
                tl.fromTo(
                  column,
                  { y: 0 },
                  {
                    y: -LIFT,
                    duration: PERIOD,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1,
                  },
                  wave * WAVE_STEP
                )
              })

            // The highlighted cube floats on its own slower rhythm above the stack.
            gsap.utils
              .toArray<SVGGElement>("[data-float]", svg)
              .forEach((cube) => {
                tl.fromTo(
                  cube,
                  { y: 0 },
                  {
                    y: -LIFT * 1.3,
                    duration: PERIOD * 1.35,
                    ease: "sine.inOut",
                    yoyo: true,
                    repeat: -1,
                  },
                  0
                )
              })

            // Skip past the last column's start offset so every column is already
            // mid-wave on the first frame instead of rising from flat.
            tl.time(MAX_WAVE * WAVE_STEP)

            // Only run while on screen: no CPU spent on off-screen loops.
            ScrollTrigger.create({
              trigger: svg,
              start: "top bottom",
              end: "bottom top",
              onToggle: (self) => (self.isActive ? tl.play() : tl.pause()),
            })
          })
        )
      )

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
