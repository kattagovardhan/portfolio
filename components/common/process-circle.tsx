"use client"

import { useRef } from "react"
import { gsap, MOTION_OK, SplitText, useGSAP } from "@/lib/gsap"

// The heading is tied to scroll position (scrubbed): it reveals word by word
// as you scroll down and hides again as you scroll back up. The circle itself
// still fades in once via the page-level `data-reveal`.
export default function ProcessCircle() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add(MOTION_OK, () => {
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

      return () => mm.revert()
    },
    { scope: root }
  )

  return (
    <div
      ref={root}
      data-reveal
      className="relative mx-auto aspect-square w-[min(78vw,31rem)] max-w-full"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-full border border-primary/15 bg-background"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[8%] rounded-full border border-primary/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[19%] rounded-full border border-primary/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] transform-[rotate(-24deg)_scaleY(.62)] rounded-full border border-dashed border-primary/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-[-4%] transform-[rotate(28deg)_scaleY(.38)] rounded-full border border-primary/10"
      />
      <span
        aria-hidden="true"
        className="absolute top-[12%] left-[20%] size-2 rounded-full bg-primary"
      />
      <span
        aria-hidden="true"
        className="absolute top-[27%] right-[7%] size-1.5 rounded-full bg-primary/70"
      />
      <span
        aria-hidden="true"
        className="absolute bottom-[16%] left-[12%] size-1.5 rounded-full border border-primary bg-background"
      />
      <span
        aria-hidden="true"
        className="absolute right-[22%] bottom-[7%] size-2 rounded-full bg-primary/50"
      />
      <span
        aria-hidden="true"
        className="absolute top-1/2 -left-2 size-1.5 -translate-y-1/2 rounded-full bg-primary/60"
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-[17%] text-center">
        <p
          data-eyebrow
          className="mb-5 font-mono text-[0.65rem] font-semibold tracking-[0.28em] text-primary uppercase sm:text-xs"
        >
          How I Work
        </p>
        <h2 className="font-sans text-3xl leading-[1.12] font-semibold tracking-tight text-foreground sm:text-4xl lg:text-[2.65rem]">
          A simple process to turn your idea into{" "}
          <span className="text-primary">reality.</span>
        </h2>
      </div>
    </div>
  )
}
