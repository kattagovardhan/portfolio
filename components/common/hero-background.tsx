"use client"

import Image from "next/image"
import { useRef } from "react"
import { gsap, MOTION_OK, useGSAP } from "@/lib/gsap"

// Two nested layers so the two effects never fight over one transform:
// - settle layer: eases from a slight zoom to rest once on load. Its start
//   scale comes from CSS (globals.css) so the server-rendered image paints
//   already zoomed: no flash, and it stays visible for LCP.
// - drift layer: moves the image down a little while the hero scrolls away.
//   This is the only scrubbed animation on the site, on decoration only.
export default function HeroBackground() {
  const root = useRef<HTMLDivElement>(null)
  const drift = useRef<HTMLDivElement>(null)
  const settle = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
        gsap.fromTo(
          settle.current,
          { scale: 1.08 },
          { scale: 1, duration: 2.4, ease: "power2.out" }
        )

        gsap.to(drift.current, {
          yPercent: 12,
          ease: "none",
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        })
      })

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div ref={drift} className="absolute inset-0 will-change-transform">
        <div
          ref={settle}
          data-hero-settle
          className="absolute inset-0 will-change-transform"
        >
          <Image
            src="/hero_background.webp"
            alt=""
            fill
            priority
            quality={90}
            sizes="100vw"
            className="object-cover object-center opacity-85"
          />
        </div>
      </div>
    </div>
  )
}
