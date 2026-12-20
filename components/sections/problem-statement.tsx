import React from "react"
import { IsometricIllustration } from "../common/IsometricCubes"
import PerspectiveGrid from "../common/PerspectiveGrid"
import { PSCards } from "@/lib/constants"

export default function ProblemStatement() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden bg-background py-20 text-foreground">
      <PerspectiveGrid />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Eyebrow */}
        <div className="mb-4 flex items-center gap-3">
          <span data-rule className="h-0.5 w-6 bg-[#1D4ED8]" />
          <span className="font-mono text-xs font-semibold tracking-wider text-[#1D4ED8] uppercase">
            THE CHALLENGE
          </span>
        </div>

        {/* Headline */}
        <h2
          data-split
          className="max-w-2xl font-sans text-4xl font-bold tracking-tight text-foreground sm:text-5xl"
        >
          Your business deserves better than a website that{" "}
          <span className="text-[#1D4ED8]">just exists.</span>
        </h2>
        <p
          data-reveal
          className="mt-4 max-w-xl text-base text-muted-foreground"
        >
          You have a business to run. But outdated websites, disconnected tools,
          and repetitive manual work make it harder to move forward.
        </p>

        {/* 3-Column Cards */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {PSCards.map((card) => (
            <div
              key={card.num}
              data-reveal
              className="flex flex-col justify-between rounded-2xl border border-stone-200/80 bg-[#FCFBF9] p-7 shadow-sm backdrop-blur-sm transition-[translate,border-color] hover:-translate-y-0.5 hover:border-[#1D4ED8]/30"
            >
              <div>
                <span className="inline-block rounded-md bg-[#1D4ED8]/10 px-2.5 py-1 font-mono text-xs font-bold text-[#1D4ED8]">
                  {card.num}
                </span>
                <h3 className="mt-4 text-xl font-bold text-foreground">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {card.desc}
                </p>
              </div>

              <IsometricIllustration variant={card.variant} />
            </div>
          ))}
        </div>

        {/* Bottom Tagline */}
        <div className="mt-14 flex items-center justify-center gap-4 text-center">
          <span
            data-rule="right"
            className="hidden h-[1.5px] w-12 bg-primary sm:block"
          />
          <p
            data-reveal
            className="text-lg font-bold text-foreground sm:text-xl"
          >
            There&apos;s a better way to build your{" "}
            <span className="text-[#1D4ED8]">digital presence.</span>
          </p>
          <span
            data-rule
            className="hidden h-[1.5px] w-12 bg-primary sm:block"
          />
        </div>
      </div>
    </section>
  )
}
